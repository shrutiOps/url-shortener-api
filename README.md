# URL Shortener API

A RESTful URL shortening application built using Node.js, Express.js, and MongoDB.

## Features

* Shorten long URLs into compact links
* Redirect short links to their original URLs
* User authentication with JWT
* Password hashing using bcrypt
* Protected routes for authenticated users
* Modular code structure using routes, controllers, models, and middleware

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Tokens (JWT)
* bcrypt
* Pug

## Getting Started

### Prerequisites

* Node.js and npm
* MongoDB connection string

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shrutiOps/url-shortener-api.git
   ```

2. Navigate to the project directory:

   ```bash
   cd url-shortener-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and configure the environment variables required by the application.

5. Start the application using the start script defined in `package.json`.

## Environment Variables

Configure the MongoDB connection string and authentication settings in your local `.env` file. Never commit real credentials or secrets to GitHub.

## Future Improvements

* Automated API testing
* API documentation
* Rate limiting and additional security improvements

## Author

Shruti Omer
