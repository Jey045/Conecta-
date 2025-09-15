@echo off
echo Installing backend dependencies...
call npm install express mongoose bcryptjs jsonwebtoken cookie-parser cors dotenv morgan express-validator socket.io multer

echo Installing development dependencies...
call npm install --save-dev nodemon

echo Dependencies installed successfully!
