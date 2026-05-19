# 在微信开发者工具中打开本项目（需先在工具里开启「服务端口」）
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$mpDir = Join-Path $projectRoot 'dist\dev\mp-weixin'

if (-not (Test-Path $mpDir)) {
  Write-Host '未找到编译产物，请先执行: npm run dev:mp-weixin' -ForegroundColor Yellow
  exit 1
}

$candidates = @(
  $env:WECHAT_DEVTOOLS_CLI,
  'C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat',
  'C:\Program Files\Tencent\微信web开发者工具\cli.bat',
  "$env:LOCALAPPDATA\微信开发者工具\cli.bat"
) | Where-Object { $_ -and (Test-Path $_) }

if (-not $candidates -or $candidates.Count -eq 0) {
  Write-Host '未找到微信开发者工具 cli.bat。' -ForegroundColor Yellow
  Write-Host '请手动打开微信开发者工具 -> 导入项目 -> 选择目录:' -ForegroundColor Cyan
  Write-Host $mpDir
  Write-Host ''
  Write-Host '或在 HBuilderX：工具 -> 设置 -> 运行配置，填写 cli.bat 完整路径后重试。'
  exit 1
}

$cli = $candidates[0]
Write-Host "使用: $cli"
Write-Host "打开项目: $mpDir"
& $cli open --project $mpDir
