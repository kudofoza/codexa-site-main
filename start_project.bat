@echo off

echo Starting MongoDB...
net start MongoDB

echo Starting Backend...
start cmd /k "cd backend && python -m uvicorn server:app --reload"

timeout /t 3 >nul

echo Starting Frontend...
start cmd /k "cd frontend && npm start"

echo DONE 
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
pause