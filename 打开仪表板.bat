@echo off
title NotebookLM 索引控制台 启动器
echo 正在启动您的个性化知识库仪表板...
echo.

:: 检查 Python 
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [警告] 未检测到 Python 环境。
    echo 将尝试直接使用默认浏览器打开 HTML 文件...
    start "" "index.html"
) else (
    echo [成功] 检测到 Python 环境，正在启动本地微型服务器以保证最佳体验...
    echo 请不要关闭此窗口，直到您结束使用。
    echo.
    echo 正在为您打开：http://localhost:8081/
    start "" "http://localhost:8081/"
    python -m http.server 8081
)

pause
