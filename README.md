# URL Shortener API

A URL shortening application built with **Node.js, Express.js, and MongoDB**, featuring user authentication and a web-based dashboard for managing shortened URLs.

## Features

- **URL Shortening:** Convert long URLs into compact, shareable links.
- **URL Redirection:** Redirect short links to their original destinations.
- **User Authentication:** Signup and login using JWT-based authentication.
- **Password Security:** Hash passwords using bcrypt.
- **Protected Routes:** Restrict dashboard and URL management operations to authenticated users.
- **URL Management:** Create, view, edit, and delete shortened URLs.
- **User-Specific URLs:** Users can manage their own shortened URLs.
- **Persistent Storage:** Store user accounts and URL records in MongoDB.
- **Web Interface:** Responsive dashboard and authentication pages built with Pug.

## Tech Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcrypt
- **Templating Engine:** Pug

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- Git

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

4. Create a `.env` file in the project root and add the environment variables required by the application, including your MongoDB connection string and authentication configuration.

5. Start the application:

   ```bash
   node index.js
   ```

6. Open the application in your browser:

   ```text
   http://localhost:3000
   ```

**Note:** Never commit your `.env` file or expose database credentials and authentication secrets.

## Application Workflow

1. Create an account or log in.
2. Access the protected dashboard.
3. Submit a long URL to generate a shortened link.
4. Open the shortened link to be redirected to its original destination.
5. Edit or delete your shortened URLs from the dashboard.
6. Log out when finished.

## Planned AI Integration

This project is planned to evolve into an **AI-Powered URL Risk Analysis System** that helps users identify potentially suspicious URLs before visiting them.

### Planned Capabilities

- **URL Risk Classification:** Analyze URL characteristics to predict potential phishing or security risks.
- **Risk Indicators:** Highlight suspicious URL patterns and explain why they may require attention.
- **Risk Reports:** Present risk categories and model confidence where appropriate.
- **Safer Redirect Experience:** Warn users about potentially risky links before redirecting them.

### Planned Technologies

- Python and scikit-learn for machine learning
- Node.js and Express.js for backend integration
- MongoDB for storing URL analysis results
- Optional LLM integration for understandable risk explanations

*Note: The AI capabilities described above are planned enhancements and are not implemented yet.*

## Future Improvements

- Automated API testing
- API documentation
- URL risk classification and analysis
- Additional security enhancements

## Author

**Shruti Omer**

GitHub: [shrutiOps](https://github.com/shrutiOps)