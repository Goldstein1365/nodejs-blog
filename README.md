# Node.js Blog Application

A simple blog platform built with Node.js, Express, MongoDB, and EJS.

## Features

- Create, read, and search blog posts
- Pagination for posts
- EJS templating with layouts and partials
- MongoDB Atlas for database
- Environment variables for sensitive data

## Project Structure

```
blog/
├── public/           # Static files (CSS, JS, images)
├── server/
│   ├── config/       # Database connection
│   ├── models/       # Mongoose models
│   └── routes/       # Express routes
├── views/            # EJS templates
│   ├── layouts/
│   └── partials/
├── .env              # Environment variables (not committed)
├── .gitignore
├── app.js            # Main server file
├── package.json
```

## Getting Started

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd blog
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the root directory.
   - Add your MongoDB URI:
     ```
     MONGODB_URI=your_mongodb_connection_string
     ```

4. **Run the app:**
   - For development:
     ```
     npm run dev
     ```
   - For production:
     ```
     npm start
     ```

5. **Visit in your browser:**
   ```
   http://localhost:5000
   ```

## Scripts

- `npm run dev` — Start server with nodemon (auto-restart on changes)
- `npm start` — Start server normally

