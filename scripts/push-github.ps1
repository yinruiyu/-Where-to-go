# 推送到 GitHub：https://github.com/yinruiyu/Where-to-go-for-fun
# 首次运行若提示登录，在浏览器中完成 GitHub 授权，或使用 Personal Access Token

Set-Location $PSScriptRoot\..

Write-Host "检查 GitHub 连接..." -ForegroundColor Cyan
$ok = (Test-NetConnection github.com -Port 443 -WarningAction SilentlyContinue).TcpTestSucceeded
if (-not $ok) {
  Write-Host "无法连接 github.com:443，请检查网络或配置代理后重试。" -ForegroundColor Yellow
  Write-Host "代理示例: git config --global http.proxy http://127.0.0.1:7890"
  exit 1
}

git push -u origin main
if ($LASTEXITCODE -eq 0) {
  Write-Host "推送成功: https://github.com/yinruiyu/Where-to-go-for-fun" -ForegroundColor Green
} else {
  Write-Host "推送失败。若需登录，请使用 GitHub Personal Access Token 作为密码。" -ForegroundColor Red
  Write-Host "创建 Token: https://github.com/settings/tokens"
}
