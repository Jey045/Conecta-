@echo off
echo Installing frontend dependencies...
call npm install next@latest react@latest react-dom@latest
call npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
call npm install @heroicons/react axios socket.io-client next-auth react-icons

echo Dependencies installed successfully!
