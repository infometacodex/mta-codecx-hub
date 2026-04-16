# MTA CodecX Frontend

React frontend application with authentication system.

## Features

- Modern React application with TypeScript
- Authentication system (Login/Register)
- User dashboard
- Responsive design with Tailwind CSS
- shadcn/ui components

## Authentication Features

- User registration and login
- Protected dashboard route
- JWT token management
- User session persistence

## Tech Stack

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- React Router

## Getting Started

1. Install dependencies:
```sh
npm install
```

2. Start the development server:
```sh
npm run dev
```

3. Make sure the backend server is running on `https://metacodecx.com`

## API Integration

The frontend connects to the backend API at:
- Login: `POST https://metacodecx.com/api/auth/login`
- Register: `POST https://metacodecx.com/api/auth/register`
- Dashboard: `GET https://metacodecx.com/api/auth/dashboard`
- Profile: `GET https://metacodecx.com/api/auth/profile`
