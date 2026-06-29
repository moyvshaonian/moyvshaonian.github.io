# =============================================
#  推送到 GitHub - 摸鱼少年的笔记分享站
#  使用方法：在 PowerShell 中运行本脚本
# =============================================

Set-Location "F:\Website"

$token = Read-Host -Prompt "请输入你的 GitHub Token"

if ([string]::IsNullOrWhiteSpace($token)) {
    Write-Host "Token 不能为空！" -ForegroundColor Red
    exit 1
}

Write-Host "[1/4] 添加文件..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) { Write-Host "git add 失败" -ForegroundColor Red; exit 1 }

Write-Host "[2/4] 提交..." -ForegroundColor Cyan
git commit -m "Update notes" 2>$null

Write-Host "[3/4] 配置远程仓库..." -ForegroundColor Cyan
git branch -M main
git remote remove origin 2>$null
git remote add origin "https://moyvshaonian:${token}@github.com/moyvshaonian/moyvshaonian.github.io.git"

Write-Host "[4/4] 推送到 GitHub（文件约 750MB，请耐心等待）..." -ForegroundColor Cyan
Write-Host "推送过程中可能需要较长时间，请不要关闭窗口" -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "" -ForegroundColor Green
    Write-Host "√ 推送成功！访问 https://moyvshaonian.github.io 查看" -ForegroundColor Green
} else {
    Write-Host "" -ForegroundColor Red
    Write-Host "× 推送失败，请检查网络和 Token 是否正确" -ForegroundColor Red
}

Read-Host "按回车键退出"
