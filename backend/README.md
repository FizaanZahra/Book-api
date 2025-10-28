# Book Inventory - Backend

This is the Express + Mongoose backend for the Book Inventory project.

## Setup

1. Copy `.env.example` to `.env` and update `MONGO_URI` if needed.
2. Install dependencies:

   npm install

3. Run the server (development):

   npm run dev

The API will be available at `http://localhost:5000` and exposes:

- POST /api/books -> add a new book
- GET /api/books -> get all books (supports query params `q`, `genre`, `author`)
- PUT /api/books/:id -> update a book
- DELETE /api/books/:id -> delete a book

