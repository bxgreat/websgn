@echo off
REM ============================================================
REM Backup script untuk Smart Global Nusantara
REM Membuat ZIP dari folder project, MENGECUALIKAN node_modules
REM dan .next agar ukuran kecil dan portable.
REM
REM Cara pakai: double-click file ini, atau jalankan dari cmd.
REM Hasil ZIP akan muncul di folder atas (Documents\Claude\).
REM ============================================================

setlocal

REM Tanggal hari ini dalam format YYYY-MM-DD (locale-safe)
for /f "tokens=2 delims==" %%a in ('wmic os get localdatetime /value ^| find "="') do set DT=%%a
set TIMESTAMP=%DT:~0,4%-%DT:~4,2%-%DT:~6,2%_%DT:~8,2%%DT:~10,2%

set SOURCE=%~dp0
set TARGET=%~dp0..\websgn-backup-%TIMESTAMP%.zip

echo.
echo Membuat backup...
echo   Sumber : %SOURCE%
echo   Target : %TARGET%
echo.

REM PowerShell zip dengan exclusion via Get-ChildItem filter
powershell -NoProfile -Command ^
  "$src = '%SOURCE%'.TrimEnd('\\'); ^
   $dst = '%TARGET%'; ^
   if (Test-Path $dst) { Remove-Item $dst -Force }; ^
   $items = Get-ChildItem -LiteralPath $src -Force | Where-Object { $_.Name -notin @('node_modules', '.next') }; ^
   Compress-Archive -Path $items.FullName -DestinationPath $dst -CompressionLevel Optimal; ^
   $size = (Get-Item $dst).Length / 1MB; ^
   Write-Host ('Selesai. Ukuran: {0:N2} MB' -f $size) -ForegroundColor Green"

echo.
pause
