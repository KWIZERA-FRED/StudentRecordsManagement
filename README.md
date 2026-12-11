# Student Records Management System

A web-based application designed to simplify student information management through an intuitive, responsive, and user-friendly interface.

## Live Application

[View Live Application](https://student-record-frontend-lyart.vercel.app/)

## Application Preview

![Student Records Management System](images/Students%20Records.jpeg)

## Features

- **Student Registration:** Register and add new student information.
- **Student Management:** View, update, and manage student records.
- **Student Listing:** Display student information in an organized table.
- **Database Integration:** Store and retrieve student information using PostgreSQL.
- **Responsive Design:** Access the application across different screen sizes.
- **REST API:** Communicate between the frontend and backend through API endpoints.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, HTML5, CSS3 |
| Backend | Python, Flask |
| Database | PostgreSQL, Neon |
| ORM | Flask-SQLAlchemy |
| API | REST API, Flask-CORS |
| Hosting | Vercel, Render |
| Version Control | Git, GitHub |

## System Architecture

The application follows a frontend-backend architecture:

1. **Frontend:** React provides the user interface and handles user interactions.
2. **Backend:** Flask processes requests and manages application logic.
3. **Database:** Neon PostgreSQL stores student records.
4. **Communication:** REST API endpoints connect the frontend to the backend.
5. **Deployment:** Vercel hosts the frontend, while Render hosts the backend.

## Project Structure

```text
StudentRecordsManagement/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── models.py
│   └── requirements.txt
│
├── frontend/
│   └── React application files
│
├── images/
│   └── Student Record.jpeg
│
└── README.md
```

*Note: Adjust the structure to match the actual repository.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KWIZERA-FRED/StudentRecordsManagement.git
```

```bash
cd StudentRecordsManagement
```

### 2. Set Up the Backend

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=your_postgresql_connection_string
```

Replace the placeholder with your actual PostgreSQL connection string.

**Security:** Never commit your `.env` file or expose database credentials.

### 4. Run the Backend

```bash
python app.py
```

### 5. Set Up the Frontend

Open another terminal and navigate to your frontend directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

*These commands assume your frontend uses Vite.*

## Deployment

| Component | Hosting Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com/) |
| Backend | [Render](https://render.com/) |
| Database | [Neon](https://neon.tech/) |

**Live Application:** [https://student-record-frontend-lyart.vercel.app/](https://student-record-frontend-lyart.vercel.app/)

## Environment Variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string |

## Author

**KWIZERA FRED**

GitHub: [KWIZERA-FRED](https://github.com/KWIZERA-FRED)

---

**Student Records Management System**

*Efficient, organized, and accessible student information management.*
