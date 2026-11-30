# TaskFlow – Full Stack Todo Management Application

A modern and responsive Todo Management Application developed using **React.js** and **Django REST Framework**. TaskFlow allows users to manage their daily tasks efficiently with a clean interface and RESTful API integration.

## Overview

TaskFlow is a full-stack web application that demonstrates frontend and backend integration. Users can create tasks, update existing tasks, delete tasks, and track their completion status.

The frontend is developed with React.js, while Django REST Framework handles API requests and database operations.

## Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios

### Backend
- Python
- Django
- Django REST Framework
- Django ORM

### Database
- SQLite / MySQL (depending on project configuration)

## Features

- **Create Tasks:** Add new tasks with titles and descriptions.
- **View Tasks:** Display all saved tasks.
- **Update Tasks:** Edit existing task information.
- **Delete Tasks:** Remove unwanted tasks.
- **Task Completion:** Mark tasks as completed or uncompleted.
- **REST API Integration:** Communicate between React and Django using Axios.
- **Database Storage:** Store task information persistently.
- **Responsive UI:** Clean interface for different screen sizes.

## Project Structure

```text
TaskFlow/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   └── Todo.jsx
│       ├── css/
│       │   └── todo.css
│       └── App.jsx
│
├── backend/
│   ├── manage.py
│   ├── project/
│   └── todo/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       └── urls.py
│
└── README.md
```

*Note: Adjust the folder structure according to your actual project.*

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos/list/` | Get all tasks |
| POST | `/api/todos/post/` | Create a task |
| PUT | `/api/todos/update/<id>/` | Update a task |
| PATCH | `/api/todos/update/<id>/` | Update task status |
| DELETE | `/api/todos/delete/<id>/` | Delete a task |

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/YOUR-USERNAME/TaskFlow-FullStack-Todo-App.git
cd TaskFlow-FullStack-Todo-App
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install django djangorestframework django-cors-headers
```

Apply migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start Django server:

```bash
python manage.py runserver
```

Backend will run at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start React development server:

```bash
npm run dev
```

The frontend will run at the URL provided by your development server.

## Application Workflow

1. React sends requests to Django REST API using Axios.
2. Django receives requests through API endpoints.
3. Django REST Framework validates and processes the data.
4. Django ORM communicates with the database.
5. API returns JSON responses to React.
6. React updates the interface with the latest task information.

## Future Improvements

- User Authentication and Authorization
- User-specific task management
- Task priorities and categories
- Task deadlines and reminders
- Search and filtering functionality

## Author

**Sultan Zaib**

Software Engineer | Python & Django Developer

GitHub: [szofficiall](https://github.com/szofficiall)

---

If you find this project useful, feel free to star the repository!