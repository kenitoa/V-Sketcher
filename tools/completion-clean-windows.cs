// Standalone .NET Framework probe. Does not invoke PowerShell or change OS policy.
using System;
using System.IO;
using System.IO.Compression;
using System.Diagnostics;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Web.Script.Serialization;

public sealed class ProbeCandidate { public string version; public string sha256; }
public sealed class ProbeFile { public string name; public string sha256; }
public sealed class ProbeManifest { public string format; public ProbeCandidate candidate; public ProbeCandidate previous; public ProbeFile[] files; }
public static class CompletionProbe {
    static readonly JavaScriptSerializer Json = new JavaScriptSerializer { MaxJsonLength = 8 * 1024 * 1024 };
    static string Hash(string file) { using (var stream = File.OpenRead(file)) using (var hash = SHA256.Create()) return BitConverter.ToString(hash.ComputeHash(stream)).Replace("-", "").ToLowerInvariant(); }
    static void Need(bool ok, string code) { if (!ok) throw new InvalidOperationException(code); }
    static Dictionary<string,object> ObjectValue(object value) { var d = value as Dictionary<string,object>; Need(d != null, "E_CLEAN_REPORT"); return d; }
    static bool Is(Dictionary<string,object> d, string key, object value) { object found; return d.TryGetValue(key, out found) && Object.Equals(found, value); }
    static string Arg(string key, string value) { Need(value.IndexOf('"') < 0, "E_CLEAN_ARGUMENT"); return "\"--" + key + "=" + value + "\""; }
    static void RetryCleanup(Action operation) {
        for (int attempt=0; ; attempt++) {
            try { operation(); return; }
            catch (IOException) { if(attempt>=7) throw; }
            catch (UnauthorizedAccessException) { if(attempt>=7) throw; }
            System.Threading.Thread.Sleep(Math.Min(200*(attempt+1),1000));
        }
    }
    static void CleanupWork(string work, string run) {
        var temp=Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar)+Path.DirectorySeparatorChar;
        Need(Path.GetFullPath(work).StartsWith(temp,StringComparison.OrdinalIgnoreCase) && Path.GetFileName(work).StartsWith("2DSC-") && (File.GetAttributes(work)&FileAttributes.ReparsePoint)==0,"E_CLEAN_WORK_ROOT");
        var owner=ObjectValue(Json.DeserializeObject(File.ReadAllText(Path.Combine(work,"owned-probe.json"))));
        Need(Is(owner,"format","2dsketcher-owned-probe/1") && Is(owner,"run",run),"E_CLEAN_WORK_OWNER");
        var pending=new Stack<KeyValuePair<string,bool>>(); pending.Push(new KeyValuePair<string,bool>(work,false));
        while(pending.Count>0) {
            var item=pending.Pop();
            Need(Path.GetFullPath(item.Key).Equals(work,StringComparison.OrdinalIgnoreCase) || Path.GetFullPath(item.Key).StartsWith(work+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase),"E_CLEAN_WORK_ROOT");
            if(item.Value) {
                if(item.Key==work) RetryCleanup(()=>File.Delete(Path.Combine(work,"owned-probe.json")));
                RetryCleanup(()=>Directory.Delete(item.Key,false)); continue;
            }
            if((File.GetAttributes(item.Key)&FileAttributes.ReparsePoint)!=0) { RetryCleanup(()=>Directory.Delete(item.Key,false)); continue; }
            pending.Push(new KeyValuePair<string,bool>(item.Key,true));
            foreach(var file in Directory.GetFiles(item.Key)) {
                if(file==Path.Combine(work,"owned-probe.json")) continue;
                var target=file; RetryCleanup(()=>File.Delete(target));
            }
            foreach(var directory in Directory.GetDirectories(item.Key)) pending.Push(new KeyValuePair<string,bool>(directory,false));
        }
    }
    static void Extract(string zip, string target) {
        Need(!Directory.Exists(target), "E_CLEAN_TARGET");
        long total = 0; var names = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        using (var archive = ZipFile.OpenRead(zip)) {
            foreach (var e in archive.Entries) {
                var key = e.FullName.Replace('\\','/');
                Need(!key.StartsWith("/") && !key.Contains(":") && !Array.Exists(key.Split('/'), p => p == "..") && names.Add(key), "E_CLEAN_ZIP_ENTRY");
                Need(((e.ExternalAttributes >> 16) & 61440) != 40960, "E_CLEAN_ZIP_LINK");
                total += e.Length; Need(total <= 3L*1024*1024*1024 && names.Count <= 20000, "E_CLEAN_ZIP_LIMIT");
                var path = Path.GetFullPath(Path.Combine(target, key));
                Need(path.StartsWith(Path.GetFullPath(target) + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase), "E_CLEAN_ZIP_ROOT");
            }
        }
        ZipFile.ExtractToDirectory(zip, target);
    }
    static string FindApp(string folder) {
        var exes = Directory.GetFiles(folder,"2DSketcher.exe",SearchOption.AllDirectories);
        Need(exes.Length == 1,"E_CLEAN_EXE");
        return exes[0];
    }
    static Dictionary<string,object> RunApp(string exe, string profile, string report, string mode, ProbeCandidate candidate, List<object> tests) {
        var start = new ProcessStartInfo(exe, Arg("profile-dir",profile)+" "+Arg("self-check-report",report)+" "+mode) {
            WorkingDirectory=Path.GetDirectoryName(exe), UseShellExecute=false, CreateNoWindow=true, RedirectStandardOutput=true, RedirectStandardError=true
        };
        foreach (var key in new [] {"ELECTRON_RUN_AS_NODE","NODE_OPTIONS","PYTHONPATH","PYTHONHOME"}) start.EnvironmentVariables.Remove(key);
        start.EnvironmentVariables["PATH"]=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"System32");
        using (var child=new Process {StartInfo=start}) {
            child.OutputDataReceived += (sender,line)=>{};
            child.ErrorDataReceived += (sender,line)=>{};
            child.Start(); child.BeginOutputReadLine(); child.BeginErrorReadLine();
            if (!child.WaitForExit(1200000)) { child.Kill(); child.WaitForExit(); throw new InvalidOperationException("E_CLEAN_TIMEOUT"); }
            child.WaitForExit(); Need(File.Exists(report),"E_CLEAN_PROCESS");
            if (child.ExitCode!=0) {
                var failure=ObjectValue(Json.DeserializeObject(File.ReadAllText(report)));
                foreach (var key in new [] {"detail","code"}) {
                    object value;
                    if (!failure.TryGetValue(key,out value) || !(value is string)) continue;
                    var match=System.Text.RegularExpressions.Regex.Match((string)value,@"\bE_[A-Z_0-9]{2,64}\b");
                    if (match.Success) throw new InvalidOperationException(match.Value);
                }
                throw new InvalidOperationException("E_CLEAN_PROCESS");
            }
        }
        var product=ObjectValue(Json.DeserializeObject(File.ReadAllText(report)));
        var worker=ObjectValue(product["worker"]);
        Need(Is(product,"passed",true) && Is(product,"appVersion",candidate.version) && Is(product,"packaged",true) && Is(product,"channel","release") && Is(worker,"frozen",true) && Is(worker,"dependencyFilesInsideBundle",true),"E_CLEAN_PACKAGED_CHECK");
        if (product.ContainsKey("character")) {
            var character=ObjectValue(product["character"]);
            Need(Is(character,"passed",true) && Is(character,"bundledModel",true) && Is(character,"deviceCalls",0),"E_CLEAN_CHARACTER");
            var routes=new HashSet<string>();
            foreach (var item in (object[])character["records"]) {
                var row=ObjectValue(item);
                Need(Is(row,"movedAndReopened",true) && Is(row,"nameInReply",true) && Is(row,"appearanceInReply",true),"E_CLEAN_CHARACTER");
                routes.Add((string)row["route"]);
            }
            var expected=new HashSet<string>(new [] {"parts","single-image","split-image"});
            if (mode=="--character-check=all") expected.Add("generated-image");
            Need(routes.SetEquals(expected),"E_CLEAN_ROUTES");
        } else {
            var protection=ObjectValue(product["protections"]);
            Need(Is(product,"workerStopped",true) && Is(protection,"sandbox",true) && Is(protection,"contextIsolation",true) && Is(protection,"nodeIntegration",false) && Is(protection,"externalNetworkBlocked",true),"E_CLEAN_PROTECTIONS");
        }
        tests.Add(new Dictionary<string,object>{{"stage",Path.GetFileNameWithoutExtension(report)},{"version",candidate.version},{"passed",true},{"reportSha256",Hash(report)}});
        return product;
    }
    public static int Main(string[] args) {
        var root = Path.GetDirectoryName(System.Reflection.Assembly.GetExecutingAssembly().Location);
        var id = DateTime.UtcNow.ToString("yyyyMMdd-HHmmss-fff") + "-" + Guid.NewGuid().ToString("N").Substring(0,8);
        string ownedWork=null;
        var result = new Dictionary<string,object> {
            {"format","2dsketcher-clean-probe/1"},{"collectedAt",DateTime.UtcNow.ToString("o")},
            {"passed",false},{"cleanWindowsVerified",false},{"updateVerified",false},{"physicalDevicesOpened",false},
            {"securityBypasses",0},{"automaticUpload",false},{"powerShellInvoked",false},{"errorCode",null},{"stage","inventory"}
        };
        try {
            bool inventory=args.Length==1 && args[0]=="--inventory-only";
            const string weightsOption="--artwork-weights=";
            bool specifiedWeights=args.Length==1 && args[0].StartsWith(weightsOption,StringComparison.Ordinal);
            Need(args.Length==0 || inventory || specifiedWeights,"E_CLEAN_ARGUMENT");
            var manifest = Json.Deserialize<ProbeManifest>(File.ReadAllText(Path.Combine(root,"kit-manifest.json")));
            Need(manifest.format == "2dsketcher-completion-kit/1" && manifest.candidate != null, "E_CLEAN_MANIFEST");
            result["candidate"] = manifest.candidate;
            var zip = Path.Combine(root,"candidate.zip"); Need(Hash(zip) == manifest.candidate.sha256, "E_CLEAN_CANDIDATE_HASH");
            var entry = Array.Find(manifest.files, f => f.name == "Run-CleanWindows.exe");
            Need(entry != null && Hash(Path.Combine(root,entry.name)) == entry.sha256, "E_CLEAN_PROBE_HASH");
            var osKey="HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion";
            var build=Convert.ToString(Microsoft.Win32.Registry.GetValue(osKey,"CurrentBuildNumber","unknown"));
            Need(System.Text.RegularExpressions.Regex.IsMatch(build,"^[0-9]{4,6}$"),"E_CLEAN_OS_BUILD");
            result["os"] = new Dictionary<string,object> {{"platform","windows"},{"build",build},{"compatibilityReportedVersion",Environment.OSVersion.Version.ToString()},{"x64",Environment.Is64BitOperatingSystem},{"logicalCores",Environment.ProcessorCount}};
            var detected = new List<string>();
            foreach (var command in new [] {"node.exe","npm.cmd","python.exe","py.exe","git.exe"}) {
                foreach (var path in (Environment.GetEnvironmentVariable("PATH") ?? "").Split(Path.PathSeparator)) {
                    try { if (File.Exists(Path.Combine(path.Trim('"'),command))) { detected.Add(command); break; } } catch (ArgumentException) { }
                }
            }
            result["developerToolsDetected"] = detected; result["developerToolsAbsent"] = detected.Count == 0;
            if (!inventory) {
                // Short, unique, test-owned TEMP root avoids .NET Framework legacy path limits.
                var tempRoot=Path.GetFullPath(Path.GetTempPath());
                var work = Path.GetFullPath(Path.Combine(tempRoot,"2DSC-"+Guid.NewGuid().ToString("N").Substring(0,12)));
                Need(work.StartsWith(tempRoot.TrimEnd(Path.DirectorySeparatorChar)+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase) && !Directory.Exists(work),"E_CLEAN_WORK_ROOT");
                Directory.CreateDirectory(work);
                File.WriteAllText(Path.Combine(work,"owned-probe.json"),Json.Serialize(new Dictionary<string,object>{{"format","2dsketcher-owned-probe/1"},{"run",id},{"candidate",manifest.candidate}}));
                ownedWork=work;
                result["privateWorkId"]=Path.GetFileName(work); result["stage"]="extract";
                var bundle = Path.Combine(work,"new version 한글 경로"); Extract(zip,bundle);
                var exe=FindApp(bundle);
                Need(File.Exists(Path.Combine(Path.GetDirectoryName(exe),"resources/worker/worker.exe")),"E_CLEAN_WORKER");
                try { X509Certificate.CreateFromSignedFile(exe); result["signaturePresence"]="PresentUnverified"; } catch (CryptographicException) { result["signaturePresence"]="NotSigned"; }
                var tests=new List<object>(); result["tests"]=tests;
                result["stage"]="character-routes";
                var firstUse=Path.Combine(work,"first-use");
                var weights=specifiedWeights?Path.GetFullPath(args[0].Substring(weightsOption.Length)):Path.Combine(root,"v1-5-pruned-emaonly.safetensors");
                bool withArtwork=File.Exists(weights);
                Need(!specifiedWeights || withArtwork,"E_CLEAN_WEIGHTS_MISSING");
                if (withArtwork) {
                    var machine=Directory.CreateDirectory(Path.Combine(firstUse,"machine"));
                    File.WriteAllText(Path.Combine(machine.FullName,"artwork-model.json"),Json.Serialize(weights));
                }
                RunApp(exe,firstUse,Path.Combine(work,"character-routes.json"),withArtwork?"--character-check=all":"--character-check=routes",manifest.candidate,tests);
                result["artworkGenerationTested"]=withArtwork;
                result["stage"]="settings";
                var profile=Path.Combine(work,"settings-profile");
                RunApp(exe,profile,Path.Combine(work,"settings.json"),"--settings-only=true --compact-editor=true",manifest.candidate,tests);
                if (manifest.previous!=null) {
                    result["stage"]="previous";
                    var previousZip=Path.Combine(root,"previous.zip");
                    Need(Hash(previousZip)==manifest.previous.sha256 && manifest.previous.version!=manifest.candidate.version,"E_CLEAN_PREVIOUS");
                    var previousFolder=Path.Combine(work,"previous"); Extract(previousZip,previousFolder);
                    var oldExe=FindApp(previousFolder);
                    var upgrade=Path.Combine(work,"upgrade-profile");
                    RunApp(oldExe,upgrade,Path.Combine(work,"before-update.json"),"--settings-only=true --compact-editor=true",manifest.previous,tests);
                    var priorFiles=Directory.GetFiles(Path.Combine(upgrade,"default-saves"),"*.2dsketch");
                    Need(priorFiles.Length>0,"E_CLEAN_PREVIOUS_SAVE"); Array.Sort(priorFiles,StringComparer.Ordinal);
                    var original=Path.Combine(upgrade,"project-a.2dsketch"); File.Copy(priorFiles[0],original);
                    var before=Hash(original);
                    const string reopen="--guide-only=true --guide-reopen-existing=true";
                    result["stage"]="update";
                    var updated=RunApp(exe,upgrade,Path.Combine(work,"after-update.json"),reopen,manifest.candidate,tests);
                    Need(Is(ObjectValue(updated["guide"]),"existingProjectEditedSavedAndReopened",true) && Hash(original)==before,"E_CLEAN_UPDATE");
                    result["updateVerified"]=true;
                    result["stage"]="rollback";
                    var back=RunApp(oldExe,upgrade,Path.Combine(work,"after-rollback.json"),reopen,manifest.previous,tests);
                    Need(Is(ObjectValue(back["guide"]),"existingProjectEditedSavedAndReopened",true) && Hash(original)==before,"E_CLEAN_ROLLBACK");
                    result["previousVersionRestored"]=true;
                    result["preservedProjectSha256"]=before;
                }
                result["passed"]=true;
                result["stage"]="complete";
            }
        } catch(Exception error) {
            var code=error.Message; result["errorCode"]=System.Text.RegularExpressions.Regex.IsMatch(code,"^E_[A-Z0-9_]{2,80}$")?code:"E_CLEAN_PROBE";
            result["errorClass"]=error.GetType().Name;
        } finally {
            if(ownedWork!=null) {
                try { CleanupWork(ownedWork,id); result["ownedTemporaryFilesRemoved"]=true; }
                catch(Exception cleanup) { result["ownedTemporaryFilesRemoved"]=false; result["cleanupErrorCode"]="E_CLEAN_TEMP_CLEANUP"; result["cleanupErrorClass"]=cleanup.GetType().Name; result["passed"]=false; }
            }
        }
        var output=Path.Combine(root,"probe-"+id+".json");
        try { using(var file=new FileStream(output,FileMode.CreateNew,FileAccess.Write)) using(var writer=new StreamWriter(file,new System.Text.UTF8Encoding(false))) writer.WriteLine(Json.Serialize(result)); }
        catch { Console.Error.WriteLine("E_CLEAN_RESULT_WRITE"); return 1; }
        Console.WriteLine("Probe result: probe-"+id+".json");
        return result["errorCode"]==null?0:1;
    }
}
