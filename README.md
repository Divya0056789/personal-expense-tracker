
# ExpenseTrack – Personal Expense Tracker

## Project Overview
ExpenseTrack is a web-based personal expense management application developed to help users manage their daily income and expenses efficiently.

Users can add, view, edit, and delete transactions. The application provides a dashboard to monitor financial activities and supports CSV export.

## Features
- User Registration
- User Login
- JWT Authentication
- Add Income and Expenses
- View Transactions
- Edit Transactions
- Delete Transactions
- Financial Dashboard
- User-specific Expense Management
- Export Transactions to CSV

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios
- React Router
- Lucide React
- Victory Charts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

### Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas
- Postman

## Project Structure

```text
ExpenseTrack/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Divya0056789/personal-expense-tracker.git
cd personal-expense-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend using the start command configured in `backend/package.json`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Security
- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Sensitive credentials are stored in environment variables.
- `.env` files must not be uploaded to GitHub.

## Future Enhancements
- Monthly and yearly expense reports.
- Budget planning.
- Recurring transactions.
- Advanced financial analytics.
- PDF report generation.

## Author
**Divya**

Computer Science and Engineering

## GitHub Repository
https://github.com/Divya0056789/personal-expense-tracker

## License
This project is developed for educational purposes.
