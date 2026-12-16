@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%PATH%;C:\Program Files\nodejs;%APPDATA%\npm"
rem Cache do Cypress em caminho sem acentos (o instalador falha com "Ágata" no caminho)
set "CYPRESS_CACHE_FOLDER=%PUBLIC%\cypress-cache"
del /q fim.txt resultado-cypress.txt 2>nul
echo [1/3] Instalando dependencias (pode levar alguns minutos)...
call npm install > log-npm-install.txt 2>&1
echo [2/3] Baixando e extraindo o executavel do Cypress...
set "DEBUG=cypress:cli*"
call npx cypress install > log-cypress-install.txt 2>&1
set "DEBUG="
call npx cypress verify >> log-cypress-install.txt 2>&1
echo [3/3] Executando Cypress no Chrome...
call npx cypress run --browser chrome > resultado-cypress.txt 2>&1
echo %ERRORLEVEL% > fim.txt
echo Concluido. Resultado em resultado-cypress.txt
timeout /t 5 >nul
