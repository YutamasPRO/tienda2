@echo off
cd /d "c:\Users\Lenovo\Desktop\tienda funcional\tienda"
start /B node app.js
timeout /T 5 /NOBREAK >nul
npm run test:selenium
