# PixelCraft Digital

A full-stack digital agency website with a secure admin portal and dynamic service management system.

## About the Project

PixelCraft Digital is a responsive digital agency website where visitors can explore company information and services. Administrators can securely log in and manage services through a protected dashboard.

## Features

### Public Website
- Responsive Home page
- About Us page
- Services page
- Contact Us page
- Dynamic services fetched from MongoDB
- Modern UI with animations

### Admin Portal
- Secure admin login
- Password hashing using bcrypt
- JWT-based authentication
- Protected admin routes
- Admin dashboard
- Add, edit and delete services
- Logout functionality

## Technology Stack

**Frontend**
- React.js
- React Router
- Axios
- Framer Motion
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Tools**
- Git and GitHub
- VS Code

## Project Structure

```text
PixelCraft-Digital/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kavitadangwal24-ui/2.-PixelCraft-Digital.git
cd 2.-PixelCraft-Digital
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=PixelCraft Admin
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

Create the admin account:

```bash
npm run create-admin
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/me` | Verify admin session |
| GET | `/api/services` | Get all services |
| POST | `/api/services` | Add a service |
| PUT | `/api/services/:id` | Update a service |
| DELETE | `/api/services/:id` | Delete a service |
| GET | `/api/health` | Backend health check |

Admin service operations require authentication.

## Security

- Passwords are hashed using bcrypt.
- JWT tokens protect admin routes.
- Environment variables store sensitive configuration.
- `.env` files are excluded from Git.

## Contact

The contact page currently uses a mailto link to open the visitor's default email application.

## Future Improvements

- Connect a real contact form submission service.
- Add production deployment.
- Improve accessibility and testing.
- Add further performance optimizations.

## Author

**Kavita Dangwal**

GitHub: https://github.com/kavitadangwal24-ui
