# JobTrack
Job Application Tracking System built using MERN Stack

# JobTrack – Job Application Tracking System

## About the Project

JobTrack is a web-based Job Application Tracking System developed using the MERN stack. It helps users manage and organize their job applications in one place.

Users can add job applications, update application statuses, search for applications, filter applications, and track their job search progress through a dashboard.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Features

- Add new job applications
- Update application status
- Delete job applications
- Search applications
- Filter applications by status
- Dashboard statistics
- MongoDB data persistence

## Project Structure

JobTrack/
├── client/
└── server/

## Installation and Setup

### Step 1: Clone the Repository

git clone https://github.com/tigalathippashivani-design/JobTrack.git

### Step 2: Open the Project

cd JobTrack

### Step 3: Install Backend Dependencies

cd server
npm install

### Step 4: Configure Environment Variables

Create a `.env` file inside the server folder.

Add your MongoDB connection string:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Never upload your actual `.env` file to GitHub.

### Step 5: Start Backend

npm start

### Step 6: Install Frontend Dependencies

Open another terminal:

cd JobTrack/client
npm install

### Step 7: Start Frontend

npm run dev

Open the local URL displayed in your terminal.

## Developer

JobTrack – MERN Stack Project
## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications List
![Applications List](screenshots/applications-list.png)

### Add Application
![Add Application](screenshots/add-application.png)s