# URL Shortener API

A RESTful URL shortening application built using Node.js, Express.js, and MongoDB.

## Features

* Shorten long URLs into compact links
* Redirect short links to their original URLs
* User authentication with JWT
* Password hashing using bcrypt
* Protected routes for authenticated users
* Modular code structure using routes, controllers, models, and middleware

## Planned AI Integration

This project is planned to evolve into an **AI-Powered URL Risk Analysis System** to help users identify potentially suspicious URLs before visiting them.

Planned capabilities:

* **URL Risk Classification:** Analyze URL characteristics to predict potential phishing or security risks.
* **Risk Indicators:** Highlight suspicious URL patterns and explain why they may require attention.
* **Risk Reports:** Present risk categories and model confidence where appropriate.
* **Safer Redirect Experience:** Warn users about potentially risky links before redirecting them.

### Planned Technologies

* Python and scikit-learn for machine learning
* Node.js and Express.js for backend integration
* MongoDB for storing URL analysis results
* Optional LLM integration for understandable risk explanations

*Note: These AI capabilities are planned enhancements and are not implemented yet.*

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
