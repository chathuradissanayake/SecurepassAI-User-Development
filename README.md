# SecurepassAI User Application

## Project Overview
SecurepassAI-User-Development is a MERN stack-based web application designed for user access control. It consists of a **frontend** built with React and a **backend** powered by Express.js and MongoDB. This project ensures secure user authentication and access management.

## Technologies Used

### Frontend
- **React**: A JavaScript library for building user interfaces.
- **MQTT**: A lightweight messaging protocol for IoT applications.
- **React-QR-Reader**: A QR code scanner for the browser.
- **CompressorJs**: Image compression for optimized uploads.
- **Vite**: A fast development server and build tool.

### Backend 
- **Node.js**: JavaScript runtime for backend development.
- **Express.js**: A minimal and flexible Node.js web application framework.
- **MongoDB**: NoSQL database for storing user data and authentication details.
- **JWT (JSON Web Token)**: Authentication and authorization mechanism.

## Getting Started

### Prerequisites
Ensure you have the following installed:
- Node.js (>= 14.x)
- npm (>= 6.x)
- MongoDB (installed locally or cloud instance like MongoDB Atlas)

## Installation

### Clone the Repository
```sh
git clone https://github.com/yourusername/SecurepassAI-User-Development.git
cd SecurepassAI-User-Development
```

### Backend Setup
1. Navigate to the backend directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root of the `backend` directory and add:
   ```env
   MONGO_URL=your_mongo_url
   JWT_SECRET=your_jwt_secret
   FRONTEND_URL=http://localhost:3001
   PORT=8000
   ```
4. Start the backend server:
   ```sh
   npm start
   ```
   The backend will be running at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```sh
   cd ../frontend
   ```
2. Install dependencies:
   ```sh
   npm install react-qr-reader --force
   npm install compressorJs --force
   npm install mqtt --save --force
   npm install
   ```
3. Create a `.env` file in the root of the `frontend` directory and add:
   ```env
   VITE_API_URL=http://localhost:8000
   VITE_API=your_api_key
   VITE_USER=your_username
   VITE_OTHER=your_other_value
   VITE_MQTT_URL=mqtt_url
   ```
4. Start the frontend development server:
   ```sh
   npm run dev
   ```
   The application will be available at `http://localhost:3001`.

## Building for Production

### Backend
For production deployment, use a process manager like **PM2**:
```sh
npm install -g pm2
pm start
```

### Frontend
To create a production build:
```sh
npm run build
```
The optimized files will be available in the `build` directory.

## Contributing
Feel free to fork this repository and submit pull requests. Any contributions are welcome!

## License
This project is licensed under the MIT License.

## Contact
For any issues or feature requests, please create an issue in the repository.

---

This README provides a structured overview of the **SecurepassAI-User-Development** application, combining both frontend and backend instructions seamlessly.

