# 🎓 Peer Teaching MERN Application

A full-stack **MERN (MongoDB, Express, React, Node.js)** web application designed to enable **peer-to-peer teaching and collaborative learning**.  
Users can explore sessions, manage learning content, and interact through a modern React UI with a secure backend API.

🔗 **Live Demo (Frontend)**  
👉 https://693961114efe4763c7be8033--glittery-cocada-d33ee4.netlify.app/

---

## ✨ Features

- 🧑‍🏫 Peer teaching session management
- 🔐 User authentication (JWT-based)
- 📚 RESTful APIs using Express & MongoDB
- ⚛️ Responsive frontend built with React
- 🛡️ Middleware-based route protection
- 🌐 Deployed frontend using Netlify

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML5, CSS3
- Axios (API calls)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

---

## 📁 Project Structure

peer-teaching-mern/
│
├── backend/
│ ├── middleware/
│ │ ├── authMiddleware.js
│ │ └── optionalAuth.js
│ │
│ ├── models/
│ │ └── Session.js
│ │
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── sessionRoutes.js
│ │
│ ├── server.js
│ ├── package.json
│ └── package-lock.json
│
├── frontend/
│ ├── public/
│ │
│ ├── src/
│ │ ├── App.js
│ │ └── App.css
│ │
│ └── package.json
│
├── .gitignore
└── README.md

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/manju79960/PeerTeachingMERN.git
cd PeerTeachingMERN

2️⃣ Backend Setup
cd backend
npm install

Create a .env file inside backend/:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Run backend server:

npm run dev


Backend will run on:

http://localhost:5000

3️⃣ Frontend Setup
cd ../frontend
npm install
npm start


Frontend will run on:

http://localhost:3000

🔌 API Endpoints (Sample)
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/sessions	Get all sessions
POST	/api/sessions	Create session
🌍 Deployment

Frontend: Netlify

Backend: Can be deployed using Render / Railway / Cyclic

Database: MongoDB

🤝 Contribution

Contributions are welcome!
Feel free to fork this repository and submit a pull request.
