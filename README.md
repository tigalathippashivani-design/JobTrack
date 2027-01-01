# JobTrack – Job Application Tracker

## About the Project

JobTrack is a full-stack job application tracking web application developed using the MERN stack.

It helps users organize and manage their job applications in one place. Users can add applications, track their status, search records and manage application details through a simple dashboard.

## Purpose

The purpose of JobTrack is to make job application management easier, more organized and efficient.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- CodeZero AI

## Features

- Add new job applications.
- View all saved applications.
- Update application details.
- Change application status.
- Delete applications.
- Search applications.
- Filter applications by status.
- Dashboard with application statistics.
- Store application records in MongoDB.
- Input validation for required fields.

## Application Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Add Application
![Add Application](./screenshots/add-application.png)

### Applications List
![Applications List](./screenshots/applications-list.png)

## Project Architecture

The project follows the MERN architecture:

1. React provides the user interface.
2. Axios sends HTTP requests from React to Express.
3. Express handles API requests and responses.
4. Mongoose communicates with MongoDB.
5. MongoDB stores job application records.

## REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/jobs` | Fetch all applications |
| POST | `/api/jobs` | Add an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Project Structure

```text
JobTrack/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── screenshots/
│   ├── dashboard.png
│   ├── add-application.png
│   └── applications-list.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tigalathippashivani-design/JobTrack.git
```

### 2. Open the Project

```bash
cd JobTrack
```

### 3. Setup Backend

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own connection string. Do not upload your `.env` file to GitHub.

### 5. Start Backend

```bash
node server.js
```

### 6. Setup Frontend

Open another terminal from the project folder:

```bash
cd client
npm install
```

### 7. Start Frontend

```bash
npm run dev
```

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Testing

The application was manually tested for its main workflows:

- Adding job applications.
- Retrieving saved applications.
- Updating application status.
- Deleting applications.
- Searching and filtering applications.
- Validating required input fields.

The GET, POST, PUT and DELETE API endpoints were also tested using Postman.

## AI-Assisted Development – CodeZero

CodeZero AI was used through Visual Studio Code during project development.

### AI-Assisted Activities

1. **Project Architecture Analysis:** Used CodeZero to review the frontend, backend, API routes and MongoDB connection.

2. **Code Review:** Used CodeZero to examine `App.jsx`, `server.js`, `jobRoutes.js` and `Job.js` for potential bugs and improvements.

3. **Frontend Review:** Reviewed search filtering logic and checked how missing application fields could affect filtering.

4. **Backend Review:** Examined MongoDB connection handling, API error handling and update operations.

5. **Independent Testing:** Verified application functionality in the browser and tested REST API operations using Postman.

### Independent Verification

AI-generated analysis and recommendations were reviewed during development. Changes were tested independently to check that the application continued to work correctly.

## Future Enhancements

- User authentication and authorization.
- Interview scheduling and reminders.
- Email notifications.
- Advanced application analytics.
- Job application reports.

## Author

JobTrack – Job Application Tracker

**GitHub Repository:**  
https://github.com/tigalathippashivani-design/JobTrack