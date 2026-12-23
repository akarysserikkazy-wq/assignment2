# Personal Portfolio Management System
**Name:** Akarys Serikkazy 
**Group:** SE-2514

## Objective
Build a REST API with Express.js using MVC architecture.


## Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | All profiles |
| GET | /api/profiles/:id | One profile |
| POST | /api/profiles | Create profile |
| PUT | /api/profiles/:id | Update profile |
| DELETE | /api/profiles/:id | Delete profile |
| GET | /api/profiles/:id/skills | All skills |
| POST | /api/profiles/:id/skills | Add skill |
| PUT | /api/profiles/:id/skills/:skillId | Update skill |
| DELETE | /api/profiles/:id/skills/:skillId | Delete skill |

## Steps
### Step 1. Project setup
I initialized the project and installed Express.
![Step 1](screenshots/step1.png)

### Step 2. Express server
I created app.js and server.js on port 3000.
![Step 2](screenshots/step2.1.png)
![Step 2](screenshots/step2.2.png)

### Step 3. MVC and routing
Models store data, controllers handle requests, routes connect URLs to controllers.
![Step 3](screenshots/get1.png)
![Step 3](screenshots/get2.png)
![Step 3](screenshots/post.png)
![Step 3](screenshots/put.png)
![Step 3](screenshots/delete.png)
![Step 3](screenshots/get3.png)

### Step 4. Middleware and error handling
I added logging, validation, 404 and 500 handlers.
![Step 4](screenshots/post2.png)
![Step 4](screenshots/post3.png)
![Step 4](screenshots/get4.png)

### Step 5. Postman testing
![GET all](screenshots/get-all.png)

## Summary
I learned how to build a CRUD API with Express and separate it into MVC layers.