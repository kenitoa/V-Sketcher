using System;
using System.ComponentModel;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.IO.MemoryMappedFiles;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;

[assembly: AssemblyTitle("2DSketcher")]
[assembly: AssemblyDescription("2DSketcher Windows portable app")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: System.Runtime.Versioning.TargetFramework(".NETFramework,Version=v4.8")]

internal static class WindowsLauncher
{
    [STAThread]
    private static int Main(string[] args)
    {
        AppContext.SetSwitch("Switch.System.IO.UseLegacyPathHandling", false);
        AppContext.SetSwitch("Switch.System.IO.BlockLongPaths", false);
        try
        {
            string localAppData = Environment.GetEnvironmentVariable("LOCALAPPDATA");
            if (string.IsNullOrEmpty(localAppData))
                localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);

            string cache = Path.Combine(localAppData, "2DSketcher-Portable");
            string installed = Path.Combine(cache, PortablePackage.Sha256.Substring(0, 16));
            string executable = Path.Combine(installed, "2DSketcher.exe");
            if (!IsReady(installed))
                PrepareWithProgress(cache, installed);

            var startInfo = new ProcessStartInfo
            {
                FileName = executable,
                Arguments = string.Join(" ", Array.ConvertAll(args, QuoteArgument)),
                UseShellExecute = false
            };
            startInfo.EnvironmentVariables.Remove("ELECTRON_RUN_AS_NODE");

            using (Process app = Process.Start(startInfo))
            {
                if (app != null)
                    return 0;
            }
        }
        catch (Win32Exception)
        {
            return ShowError("2DSketcher를 시작할 수 없습니다. Windows 실행 권한을 확인해 주세요.");
        }
        catch (InvalidDataException)
        {
            return ShowError("내장 앱 파일이 손상되었습니다. 2DSketcher.exe를 다시 내려받으세요.");
        }
        catch (UnauthorizedAccessException)
        {
            return ShowError("Windows 사용자 폴더에 앱을 준비할 권한이 없습니다.");
        }
        catch (IOException error)
        {
            Console.Error.WriteLine("{0} (0x{1:X8})", error.GetType().Name, error.HResult);
            return ShowError("앱 파일을 준비할 수 없습니다. 사용자 폴더의 여유 공간과 접근 권한을 확인해 주세요.");
        }

        return ShowError("2DSketcher를 시작할 수 없습니다.");
    }

    private static bool IsReady(string folder)
    {
        return File.Exists(Path.Combine(folder, "2DSketcher.exe"))
            && File.Exists(Path.Combine(folder, "resources", "app.asar"));
    }

    private static void PrepareWithProgress(string cache, string installed)
    {
        Exception failure = null;
        Application.EnableVisualStyles();
        using (var form = new Form())
        {
            form.Text = "2DSketcher";
            form.ClientSize = new System.Drawing.Size(340, 78);
            form.StartPosition = FormStartPosition.CenterScreen;
            form.FormBorderStyle = FormBorderStyle.FixedDialog;
            form.ControlBox = false;
            form.Controls.Add(new Label
            {
                AutoSize = true, Left = 16, Top = 14, Text = "처음 실행할 앱 파일을 준비하고 있습니다."
            });
            form.Controls.Add(new ProgressBar
            {
                Left = 16, Top = 41, Width = 308, Height = 16, Style = ProgressBarStyle.Marquee
            });
            form.Shown += async (sender, eventArgs) =>
            {
                try { await Task.Run(() => Prepare(cache, installed)); }
                catch (Exception error) { failure = error; }
                finally { form.Close(); }
            };
            Application.Run(form);
        }
        if (failure != null)
            System.Runtime.ExceptionServices.ExceptionDispatchInfo.Capture(failure).Throw();
    }

    private static void Prepare(string cache, string installed)
    {
        Directory.CreateDirectory(cache);
        if ((File.GetAttributes(cache) & FileAttributes.ReparsePoint) != 0)
            throw new IOException("Invalid runtime cache directory.");

        using (AcquirePreparationLock(installed + ".lock"))
        {
            if (IsReady(installed))
                return;

            string staging = Path.Combine(cache, ".unpack-" + Guid.NewGuid().ToString("N").Substring(0, 16));
            Directory.CreateDirectory(staging);
            try
            {
                ExtractPayload(staging);
                if (!IsReady(staging))
                    throw new InvalidDataException("Incomplete portable package.");

                if (Directory.Exists(installed))
                    Directory.Move(installed, installed + ".incomplete-" + Guid.NewGuid().ToString("N"));
                Directory.Move(staging, installed);
            }
            finally
            {
                if (Directory.Exists(staging))
                    Directory.Delete(staging, true);
            }
        }
    }

    private static FileStream AcquirePreparationLock(string path)
    {
        var timer = Stopwatch.StartNew();
        while (true)
        {
            try { return new FileStream(path, FileMode.OpenOrCreate, FileAccess.Write, FileShare.None); }
            catch (IOException error)
            {
                if ((error.HResult & 0xFFFF) != 32 || timer.Elapsed >= TimeSpan.FromMinutes(5))
                    throw;
                Thread.Sleep(200);
            }
        }
    }

    private static void ExtractPayload(string staging)
    {
        string self = Assembly.GetExecutingAssembly().Location;
        long start = new FileInfo(self).Length - PortablePackage.Bytes;
        if (start <= 0)
            throw new InvalidDataException("Missing embedded payload.");
        string prefix = staging + Path.DirectorySeparatorChar;

        // The mapped view exposes just the ZIP. Extraction reads with a reusable buffer.
        using (var executable = new FileStream(self, FileMode.Open, FileAccess.Read, FileShare.Read | FileShare.Delete))
        using (var mapping = MemoryMappedFile.CreateFromFile(
            executable, null, 0, MemoryMappedFileAccess.Read, HandleInheritability.None, true))
        using (var payload = mapping.CreateViewStream(start, PortablePackage.Bytes, MemoryMappedFileAccess.Read))
        using (var sha256 = SHA256.Create())
        {
            string digest = BitConverter.ToString(sha256.ComputeHash(payload)).Replace("-", "");
            if (!string.Equals(digest, PortablePackage.Sha256, StringComparison.OrdinalIgnoreCase))
                throw new InvalidDataException("Embedded payload checksum mismatch.");
            payload.Position = 0;

            using (var zip = new ZipArchive(payload, ZipArchiveMode.Read, true))
            {
                var buffer = new byte[128 * 1024];
                foreach (ZipArchiveEntry entry in zip.Entries)
                {
                    string destination = Path.GetFullPath(Path.Combine(staging, entry.FullName));
                    if (entry.FullName.IndexOf(':') >= 0 || !destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                        throw new InvalidDataException("Invalid embedded file path.");
                    if (entry.Name.Length == 0)
                    {
                        Directory.CreateDirectory(destination);
                        continue;
                    }
                    Directory.CreateDirectory(Path.GetDirectoryName(destination));
                    using (Stream input = entry.Open())
                    using (Stream output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write))
                    {
                        int read;
                        while ((read = input.Read(buffer, 0, buffer.Length)) > 0)
                            output.Write(buffer, 0, read);
                    }
                }
            }
        }
    }

    private static int ShowError(string message)
    {
        MessageBox.Show(message, "2DSketcher", MessageBoxButtons.OK, MessageBoxIcon.Error);
        return 1;
    }

    private static string QuoteArgument(string argument)
    {
        // Windows counts backslashes before each literal or closing quotation mark.
        var quoted = new StringBuilder().Append('"');
        int backslashes = 0;
        foreach (char character in argument)
        {
            if (character == '\\')
            {
                backslashes++;
                continue;
            }

            int escapeCount = character == '"' ? backslashes * 2 + 1 : backslashes;
            quoted.Append('\\', escapeCount).Append(character);
            backslashes = 0;
        }

        return quoted.Append('\\', backslashes * 2).Append('"').ToString();
    }
}
