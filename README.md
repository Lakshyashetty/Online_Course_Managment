# Online Course Management System

## Objective

Develop an **Online Course Management System** using Express.js, MongoDB, Mongoose, EJS, Bootstrap, MVC Architecture, and Session Management. The system allows users to register, log in, and manage (Create, Read, Update, Delete) course records. All course operations are protected and accessible only after login.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Bootstrap 5
- Express Session
- bcryptjs (password hashing)
- method-override (for PUT / DELETE from forms)

## Project Features

- **User Registration** — Full Name, Email, Password (password stored hashed with bcryptjs).
- **User Login** — Authentication using Email and Password; a session is created on success.
- **User Logout** — Destroys the session and redirects to the login page.
- **Session Management** — The following pages are accessible only after login. Any attempt to access them without logging in redirects to the Login page:
  - Insert Course
  - Display Courses
  - Update Course
  - Delete Course
  - Logout
- **Course CRUD**
  - **Insert Course** — Add Course Name, Trainer Name, Duration, Fees.
  - **Display Courses** — All courses shown in a Bootstrap table.
  - **Update Course** — Edit existing course details.
  - **Delete Course** — Remove a course record.
- **MVC Architecture** — Clean separation of Models, Controllers, Routers, and Views.

## Project Structure

```
online-course-management/
├── app.js                       # Entry point
├── db.js                        # MongoDB connection
├── package.json
├── module/                      # Models
│   ├── usermodule.js
│   └── coursemodule.js
├── controller/                  # Controllers
│   ├── usercontroller.js
│   └── coursecontroller.js
├── router/                      # Routers
│   ├── userrouter.js
│   └── courserouter.js
├── views/                       # EJS Views
│   ├── register.ejs
│   ├── login.ejs
│   ├── dashboard.ejs
│   ├── courses.ejs
│   ├── addcourse.ejs
│   └── editcourse.ejs
├── public/                      # Static assets
│   └── css/style.css
└── Screenshots/                 # Project screenshots
```

## Installation Steps

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd online-course-management
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally on the default port `27017`.
   The app connects to the database `course_management` (see `db.js`).

## How to Run the Project

1. Start MongoDB (local server).
2. Run the app:
   ```bash
   npm start
   ```
   or, during development (auto-reload):
   ```bash
   npm run dev
   ```
3. Open the browser at:
   ```
   http://localhost:4000
   ```

### Routes

| Method | Route                | Description                       | Protected |
|--------|----------------------|-----------------------------------|-----------|
| GET    | `/`                  | Registration page                 | No        |
| POST   | `/register`          | Create a new user                 | No        |
| GET    | `/login`             | Login page                        | No        |
| POST   | `/login`             | Authenticate user (email/password)| No        |
| GET    | `/dashboard`         | Home / Dashboard                  | Yes       |
| GET    | `/logout`            | Destroy session                   | Yes       |
| GET    | `/courses`           | Display all courses               | Yes       |
| GET    | `/addcourse`         | Add-course form                   | Yes       |
| POST   | `/addcourse`         | Insert a course                   | Yes       |
| GET    | `/editcourse/:id`    | Edit-course form                  | Yes       |
| PUT    | `/updatecourse/:id`  | Update a course                   | Yes       |
| DELETE | `/delete/:id`        | Delete a course                   | Yes       |

## GitHub Repository Link

https://github.com/Lakshyashetty/Online_Course_Managment.git

![alt text](</Screenshots/dash.png>)
- ![alt text](  ./Screenshots/add.png)
-![alt text]( ../Screenshots/edit.png)
- ![alt text](./Screenshots/afterEdit.png )   
- ![alt text](./Screenshots/delete.png)
- ![alt text](./Screenshots/afterDelete.png)
- ![alt text](./Screenshots/logout.png)
- ![alt text](./Screenshots/db.png)
- ![alt text](./Screenshots/userDb.png)
- ![alt text](./Screenshots/courseDb.png)
