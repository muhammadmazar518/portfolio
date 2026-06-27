# Personal Portfolio Website

A full-stack personal portfolio website built with React.js, Node.js, Express.js, and MongoDB.

## Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Framer Motion
- Axios
- react-helmet-async

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Nodemailer
- Helmet
- express-rate-limit
- express-validator

## Features

- Modern glassmorphism design with gradient backgrounds
- Dark/Light mode toggle
- Fully responsive (mobile, tablet, desktop)
- Typing animation on hero section
- Animated counters on About page
- Progress bars on Skills page
- Project filtering by category
- Vertical timeline for experience/education
- Contact form with email notification
- Form validation (client + server)
- Scroll to top button
- Smooth page transitions with Framer Motion
- SEO meta tags
- Lazy loading for optimal performance

## Project Structure

```
portfolio/
├── client/                # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── data/          # Portfolio sample data
│   │   ├── hooks/         # Custom hooks
│   │   └── App.jsx        # Main app with routing
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── server/                # Express Backend
│   ├── routes/            # API routes
│   ├── controllers/       # Route handlers
│   ├── middleware/         # Validation & error handling
│   ├── config/            # DB & email config
│   ├── models/            # Mongoose models
│   ├── server.js          # Entry point
│   └── package.json
├── package.json           # Root scripts
└── README.md
```

## Getting Started

### Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install all dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
cp server/.env.example server/.env
```
Edit `server/.env` with your credentials.

4. Start development servers:
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Build for Production

```bash
npm run build
npm start
```

## Environment Variables

| Variable     | Description                          | Required |
|-------------|--------------------------------------|----------|
| PORT        | Backend server port                  | No       |
| EMAIL_USER  | Gmail address for Nodemailer         | No       |
| EMAIL_PASS  | Gmail app password                   | No       |
| MONGODB_URI | MongoDB connection string            | No       |
| CLIENT_URL  | Frontend URL for CORS                | No       |

> Note: Email and database features are optional. The contact form works without them but will not store or forward messages.

## Deployment

- **Frontend**: Deploy the `client/dist` folder to Vercel
- **Backend**: Deploy the `server/` folder to Render
- **Database**: MongoDB Atlas

## API Endpoints

### Health Check
```
GET /api/health
```

### Contact Form
```
POST /api/contact
Body: { name, email, subject, message }
```

## License

MIT
