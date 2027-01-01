# CivicFix

CivicFix is a civic issue reporting website. Citizens can report local problems and track their progress, while administrators and workers manage and resolve complaints.

## Features

- Citizens can create complaints with photos and track their status.
- Administrators can manage complaints, categories, citizens, and workers.
- Workers can view assigned complaints and submit resolution proof.
- Role-based access for citizens, administrators, and workers.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB
- Image storage: Cloudinary
- Authentication: JSON Web Tokens (JWT)

## Setup

### 1. Configure the server

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@example.com
ADMIN_MOBILE=9999999999
ADMIN_PASSWORD=change_this_password
```

Install dependencies and start the server:

```bash
cd server
npm install
npm run server
```

### 2. Start the frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

The frontend proxies API requests to the backend at `http://localhost:5000`.

## Security

Keep `.env` files private. Use strong, unique secrets and passwords, especially before deploying the application.
