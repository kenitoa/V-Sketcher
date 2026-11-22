const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);

// Query only numeric resource fields. Exclude this measurement process from the
// Electron tree, and attribute each GPU adapter counter to its owning process.
const query = `
$ErrorActionPreference = 'Stop'
$rows = @(Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId,WorkingSetSize,PrivatePageCount)
$probe = $rows | Where-Object ProcessId -eq $PID
$tree = [System.Collections.Generic.HashSet[uint32]]::new()
[void]$tree.Add($probe.ParentProcessId)
do {
  $count = $tree.Count
  foreach ($row in $rows) {
    if ($row.ProcessId -ne $PID -and $tree.Contains($row.ParentProcessId)) {
      [void]$tree.Add($row.ProcessId)
    }
  }
} until ($count -eq $tree.Count)
$members = @($rows | Where-Object { $tree.Contains($_.ProcessId) })
$gpu = @(Get-CimInstance Win32_PerfRawData_GPUPerformanceCounters_GPUProcessMemory -Property Name,DedicatedUsage,SharedUsage |
  Where-Object { $_.Name -match '^pid_(\\d+)_' -and $tree.Contains([uint32]$Matches[1]) })
if (-not $gpu.Count) { throw 'E_MEDIA_GPU_COUNTER' }
[pscustomobject]@{
  processes = $members.Count
  workingSetBytes = ($members | Measure-Object WorkingSetSize -Sum).Sum
  privateBytes = ($members | Measure-Object PrivatePageCount -Sum).Sum
  gpuProcessAdapterCounters = $gpu.Count
  gpuDedicatedBytes = ($gpu | Measure-Object DedicatedUsage -Sum).Sum
  gpuSharedBytes = ($gpu | Measure-Object SharedUsage -Sum).Sum
} | ConvertTo-Json -Compress`;

exports.sample = async () => {
  const { stdout } = await run(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-Command', query],
    {
      windowsHide: true,
      timeout: 15000,
      maxBuffer: 8192,
    },
  );
  return JSON.parse(stdout);
};
