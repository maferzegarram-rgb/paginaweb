# Marketing Studio - diagnostico del equipo (Windows). SOLO LECTURA: no instala ni cambia nada.
# Uso (PowerShell, sin permisos de administrador):
#   powershell -ExecutionPolicy Bypass -File scripts\diagnose_windows.ps1
# Copia el resultado (o el archivo diagnose-report.txt) y pegalo en Claude Code.

$ErrorActionPreference = 'SilentlyContinue'
$out = @()
function Add($k, $v) { $script:out += ('{0,-22} {1}' -f $k, $v) }

$os = Get-CimInstance Win32_OperatingSystem
Add 'Windows' "$($os.Caption) $($os.Version) ($($os.OSArchitecture))"
$cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
Add 'CPU' "$($cpu.Name.Trim()) - $($cpu.NumberOfCores) nucleos / $($cpu.NumberOfLogicalProcessors) hilos"
Add 'RAM' ('{0:N1} GB' -f ($os.TotalVisibleMemorySize / 1MB))

Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object {
  Add "Disco $($_.DeviceID)" ('{0:N0} GB libres de {1:N0} GB' -f ($_.FreeSpace / 1GB), ($_.Size / 1GB))
}

Get-CimInstance Win32_VideoController | ForEach-Object {
  Add 'GPU' "$($_.Name) - driver $($_.DriverVersion)"
}

$smi = Get-Command nvidia-smi -ErrorAction SilentlyContinue
if ($smi) {
  $q = & nvidia-smi --query-gpu=name,memory.total,driver_version,compute_cap --format=csv,noheader 2>$null
  Add 'NVIDIA (nvidia-smi)' $q
  $cuda = (& nvidia-smi 2>$null | Select-String 'CUDA Version:\s*([\d.]+)').Matches.Groups[1].Value
  Add 'CUDA max (driver)' $cuda
} else { Add 'NVIDIA (nvidia-smi)' 'no encontrado (sin GPU NVIDIA o sin driver)' }

$nvcc = Get-Command nvcc -ErrorAction SilentlyContinue
Add 'CUDA Toolkit (nvcc)' ($(if ($nvcc) { (& nvcc --version | Select-String 'release').ToString().Trim() } else { 'no instalado (no es necesario)' }))

foreach ($t in @('python', 'py', 'node', 'npm', 'git', 'ffmpeg', 'ffprobe', 'winget')) {
  $c = Get-Command $t -ErrorAction SilentlyContinue
  if ($c) {
    $v = switch ($t) {
      'ffmpeg'  { (& ffmpeg -hide_banner -version | Select-Object -First 1) }
      'ffprobe' { (& ffprobe -hide_banner -version | Select-Object -First 1) }
      'winget'  { (& winget --version) }
      default   { (& $t --version 2>&1 | Select-Object -First 1) }
    }
    Add $t "$v  [$($c.Source)]"
  } else { Add $t 'NO instalado' }
}

if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  $enc = (& ffmpeg -hide_banner -encoders 2>$null | Select-String 'nvenc|libx264|libvpx-vp9|libsvtav1' | ForEach-Object { ($_ -split '\s+')[2] }) -join ', '
  Add 'FFmpeg encoders' $enc
}

$vk = Get-ChildItem "$env:WINDIR\System32\vulkan-1.dll" -ErrorAction SilentlyContinue
Add 'Vulkan (Real-ESRGAN)' ($(if ($vk) { 'disponible' } else { 'no encontrado' }))

$claude = Test-Path "$env:USERPROFILE\.claude"
Add 'Claude Code config' ($(if ($claude) { "$env:USERPROFILE\.claude (no se modifica)" } else { 'no encontrada' }))

$report = "=== Marketing Studio - Diagnostico $(Get-Date -Format s) ===`n" + ($out -join "`n")
$report
$report | Out-File -Encoding utf8 -FilePath (Join-Path (Get-Location) 'diagnose-report.txt')
Write-Host "`nGuardado en diagnose-report.txt"
