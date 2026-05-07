# TaskFlow DB 🗃️

> Cloud-powered data persistence for task management

## Project Overview
TaskFlow DB transitions the TaskFlow API from in-memory storage to MongoDB Atlas using Mongoose ODM. It implements proper data modeling, schema validation, and production-ready database operations.

## Tech Stack
- **Runtime:** Node.js v24
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Cloud)
- **ODM:** Mongoose
- **Security:** dotenv for environment variables

## Project Structure
taskflow-backend/
├── controllers/
│   └── taskController.js   
├── models/
│   └── Task.js             
├── routes/
│   └── taskRoutes.js       
├── src/db/
│   └── connect.js          
├── .env                    
└── server.js               

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Setup Instructions
1. Clone the repository
2. Run `npm install`
3. Create `.env` file:
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=3000
4. Run `node server.js`

## Skills Gained
- MongoDB Atlas cloud database setup
- Mongoose ODM schema design
- REST API with persistent storage
- Environment variable management
- Production-ready error handling