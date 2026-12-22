# HTTP Server

A lightweight user-management REST API built with **Node.js**, **TypeScript**, and **MongoDB** (through Mongoose).

## Tech stack

[![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-language-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-ODM-880000)](https://mongoosejs.com/)

The server uses Node.js's built-in `http` module; it does not use a web framework such as Express.

## Features

- Create, list, update, and delete users
- Store user records in MongoDB
- Return JSON responses
- Automatically track user creation and update timestamps

## Requirements

- Node.js and npm
- A running MongoDB server or MongoDB Atlas connection string

## Quick start

### 1. Install dependencies

From the `http-server` directory, run:

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017
```

`PORT` must be an integer. The application connects to the database named `HTTP`; `MONGODB_URI` should point to your MongoDB server. Keep real credentials out of source control.

### 3. Build and start

```bash
npm run build
npm start
```

The server connects to MongoDB before it starts listening. With the example configuration, the API is available at `http://localhost:3000`.

## Development

The development script runs Nodemon against the compiled output. Start the TypeScript compiler in watch mode and the server in separate terminals:

```bash
# Terminal 1: compile once, then recompile when source files change
npm run watch
```

```bash
# Terminal 2: restart the server when dist/ changes
npm run dev
```

Make sure `dist/` exists before starting `npm run dev`: run `npm run build` once, or start `npm run watch` first.

## API reference

All responses use JSON. The `:id` path parameter is the user’s numeric `id` field, not MongoDB’s `_id`.

| Method | Endpoint | Purpose | Successful status |
| --- | --- | --- | --- |
| `GET` | `/` | Health check | `200` |
| `GET` | `/users` | List users, newest first | `200` |
| `POST` | `/users` | Create a user | `201` |
| `PUT` | `/users/:id` | Update a user | `200` |
| `DELETE` | `/users/:id` | Delete a user | `200` |

### User fields

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | number | Required, unique, minimum value `1` |
| `name` | string | Required, trimmed, minimum length `2` |
| `email` | string | Required and unique |

Mongoose generates `_id`, `createdAt`, and `updatedAt` for each user.

### Health check

```bash
curl http://localhost:3000/
```

Example response:

```json
{
  "success": true,
  "message": "Server is running"
}
```

### Create a user

Send `id`, `name`, and `email` in the request body:

```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"id":1,"name":"Ada Lovelace","email":"ada@example.com"}'
```

### List users

```bash
curl http://localhost:3000/users
```

The response contains the users in the `data` array, sorted by creation time with the newest first.

### Update a user

```bash
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d '{"name":"Ada Byron","email":"ada@example.com"}'
```

### Delete a user

```bash
curl -X DELETE http://localhost:3000/users/1
```

If the user in an update or delete request does not exist, the API returns `404`. Invalid request bodies can return `400`; unexpected server or database errors can return `500`.

> **Windows PowerShell:** Use `curl.exe` instead of `curl` in the examples.

## Project structure

```text
http-server/
├── src/
│   ├── config/       # Environment variables and MongoDB connection
│   ├── constants/    # Database name
│   ├── model/        # Mongoose user schema and model
│   ├── services/     # Request-body and JSON response helpers
│   ├── types/        # TypeScript user type
│   └── server.ts     # HTTP server and API routes
├── .env              # Local environment variables (ignored by Git)
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
├── dist/             # Compiled output (created by npm run build; ignored by Git)
└── node_modules/     # Installed dependencies (created by npm install; ignored by Git)
```

## npm scripts

| Command | Description |
| --- | --- |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Start the compiled server |
| `npm run dev` | Run the compiled server with Nodemon |
| `npm run watch` | Compile TypeScript and watch for source changes |
