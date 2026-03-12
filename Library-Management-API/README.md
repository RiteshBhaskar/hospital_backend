# Library Management System API

Backend API for a web-based Library Management System to manage books, members, and borrowing records using Node.js, Express, and MongoDB.

## Features Let library administration:
a. Add new books to the library
b. View all book records
c. Update book details
d. Delete book records
e. Search books by title

## Technology Stack
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **Dotenv** (Environment variables)
- **Cors** (Cross-Origin Resource Sharing)

## Local Setup

1. **Clone the repository** (if you haven't already)
   ```bash
   git clone <YOUR_GITHUB_REPO_LINK>
   cd Library-Management-API
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/libraryDB?retryWrites=true&w=majority
   ```
   *Note: Replace `<username>` and `<password>` with your actual MongoDB Atlas credentials.*

4. **Run the server**
   ```bash
   node server.js
   ```

## Deployment Instructions

### 1. Deploying to GitHub
1. Create a `New Repository` on your GitHub account (e.g., `Library-Management-API`).
2. Run the following commands in your local project directory:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Library API"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/Library-Management-API.git
   git push -u origin main
   ```

### 2. Deploying on Render
1. Go to [Render](https://render.com/) and create a free account or log in.
2. Click on **New** -> **Web Service**.
3. Connect your GitHub account and select the `Library-Management-API` repository you just created.
4. Fill in the following settings:
   - **Name**: `library-management-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Go to the **Environment** section (Advanced) on Render and click **Add Environment Variable**:
   - Key: `MONGO_URI`, Value: `your_mongodb_connection_string` (from your `.env` file)
   - Key: `PORT`, Value: `10000` (Render will assign its own port, but setting it is fine)
6. Click **Create Web Service**. Wait for the build and deployment to complete.
7. Your API will be live at `https://library-management-api-xxxx.onrender.com`.

## API Endpoints (Postman Testing)
- **POST** `/books`
  ```json
  {
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0743273565",
    "genre": "Fiction",
    "publisher": "Scribner",
    "publicationYear": 1925,
    "totalCopies": 5
  }
  ```
- **GET** `/books`
- **GET** `/books/:id`
- **PUT** `/books/:id`
  ```json
  {
    "availableCopies": 4
  }
  ```
- **DELETE** `/books/:id`
- **GET** `/books/search?title=Gatsby`
