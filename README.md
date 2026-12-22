# HTTP Server

A small REST API for managing users. It is built with Node.js, TypeScript, and Mongoose, and stores data in MongoDB.

## Requirements

- Node.js and npm
- A MongoDB instance and its connection URI

## Setup

1. Open a terminal in this project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017
   ```

   `PORT` must be an integer. The application uses the `HTTP` database name; configure the URI to connect to your MongoDB server.

4. Compile the TypeScript:

   ```bash
   npm run build
   ```

5. Start the server:

   ```bash
   npm start
   ```

The server connects to MongoDB before listening on the configured port.

## Development

Run `npm run build` first to create the compiled files in `dist/`. Then start the server with:

```bash
npm run dev
```

`npm run dev` uses Nodemon to restart the compiled server when files in `dist/` change. To recompile TypeScript automatically while editing, run `npm run watch` in another terminal.

## API

The base URL below assumes `PORT=3000`.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Check that the server is running |
| `GET` | `/users` | List users, newest first |
| `POST` | `/users` | Create a user |
| `PUT` | `/users/:id` | Update a user by its numeric `id` |
| `DELETE` | `/users/:id` | Delete a user by its numeric `id` |

The `:id` in update and delete paths is the user’s numeric `id` field, not MongoDB’s `_id`.

### User fields

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | Required, unique, and at least `1` |
| `name` | string | Required, trimmed, at least 2 characters |
| `email` | string | Required and unique |

MongoDB adds `_id`; Mongoose also adds `createdAt` and `updatedAt` timestamps.

### Create a user

```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"id":1,"name":"Ada Lovelace","email":"ada@example.com"}'
```

### List users

```bash
curl http://localhost:3000/users
```

### Update a user

```bash
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d '{"name":"Ada Byron","email":"ada@example.com"}'
```

### Delete a user

```bash
curl -X DELETE http://localhost:3000/users/1
```

In Windows PowerShell, use `curl.exe` in place of `curl`.

API responses are JSON. Successful creation returns HTTP `201`; successful reads, updates, and deletes return HTTP `200`. Requests for a user that does not exist return HTTP `404`.

## Project structure

```text
src/
├── config/       # Environment variables and MongoDB connection
├── constants/    # Database constants
├── model/        # Mongoose schemas and models
├── services/     # JSON response and request-body helpers
├── types/        # TypeScript types
└── server.ts     # HTTP server and API routes
```

## npm scripts

| Script | Description |
| --- | --- |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Run the compiled server |
| `npm run dev` | Run the compiled server with Nodemon |
| `npm run watch` | Recompile TypeScript when source files change |
