# Conecta+ - Setup Guide

This guide will help you set up the Conecta+ platform locally for development.

## Prerequisites

- Node.js (v16 or later)
- npm (comes with Node.js)
- MongoDB (local or MongoDB Atlas)
- Git (optional)

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   - On Windows: Run `install_deps.bat`
   - Or manually:
     ```bash
     npm install express mongoose bcryptjs jsonwebtoken cookie-parser cors dotenv morgan express-validator socket.io multer
     npm install --save-dev nodemon
     ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` as needed

4. Start the development server:
   ```bash
   npm run dev
   ```
   The server will be available at `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   - On Windows: Run `install_deps.bat`
   - Or manually:
     ```bash
     npm install next@latest react@latest react-dom@latest
     npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
     npm install @heroicons/react axios socket.io-client next-auth react-icons
     ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

## Database Setup

1. Install MongoDB Community Edition from [MongoDB's website](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. Create a database named `conecta-plus` or update the connection string in `.env`

## Available Scripts

### Backend
- `npm run dev` - Start the development server with hot-reload
- `npm start` - Start the production server

### Frontend
- `npm run dev` - Start the Next.js development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server

## Project Structure

```
conecta-plus/
├── backend/               # Backend (Node.js/Express)
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── utils/         # Utility functions
│   │   └── index.js       # Application entry point
│   └── .env               # Environment variables
└── frontend/              # Frontend (Next.js)
    ├── public/            # Static files
    ├── src/
    │   ├── app/           # Next.js 13+ app directory
    │   ├── components/    # Reusable components
    │   └── styles/        # Global styles
    └── .env.local         # Frontend environment variables
```

## Deployment

### Backend
1. Set up a production MongoDB database (e.g., MongoDB Atlas)
2. Update environment variables in production
3. Install PM2 globally: `npm install -g pm2`
4. Start the server: `pm2 start src/index.js --name "conecta-plus-api"`

### Frontend
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Or deploy to Vercel/Netlify using their CLI tools

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
