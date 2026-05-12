# Task Management System Backend

Spring Boot backend for a Task Management System with JWT authentication, MySQL persistence, layered architecture, DTOs, and global exception handling.

## Tech Stack

- Spring Boot 3
- Spring Security (JWT)
- Spring Data JPA
- MySQL
- Lombok
- Maven

## Project Structure

- `config` - security configuration
- `controller` - REST controllers
- `service` - business logic layer
- `repository` - data access layer
- `entity` - JPA entities
- `dto` - API request/response objects
- `exception` - centralized exception handling
- `security` - JWT service and authentication filter

## Setup

1. Create MySQL database or let it auto-create:
   - Database: `task_management_db`
2. Update credentials in `src/main/resources/application.properties`.
3. Configure a secure JWT secret in `application.properties`:
   - `app.jwt.secret` must be at least 32 bytes.
4. Run:
   - `mvn spring-boot:run`

## Authentication APIs

Base path: `/api/auth`

- `POST /register` - Register user and return JWT
- `POST /login` - Authenticate user and return JWT

Use response token in header:

`Authorization: Bearer <jwt-token>`

## Task APIs

Base path: `/api/tasks` (requires JWT)

- `GET /` - List tasks for logged-in user
- `GET /{id}` - Get one task
- `POST /` - Create task
- `PUT /{id}` - Update task
- `DELETE /{id}` - Delete task

## Task Request Body Example

```json
{
  "title": "Finish backend",
  "description": "Complete JWT and task CRUD",
  "status": "IN_PROGRESS"
}
```
