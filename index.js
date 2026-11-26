require('dotenv').config();
console.log("Server starting...");
const path = require('path');

const express = require('express')
const mongoose = require('mongoose')
const dns = require('dns');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const sanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const app = express()
const { loadUser } = require('./middleware/authMiddleware');

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

const urlRoutes = require('./routes/urlRoutes')
const authRoutes = require('./routes/authRoutes')

const globalErrorHandler = require('./middleware/errorMiddleware')
const AppError = require('./utils/appError')
 
let limiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again in an hour!'
});

dns.setServers(['1.1.1.1', '8.8.8.8']);


mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000
})
.then(() => console.log("MongoDB Connected"))
.catch(err => {
  console.log("MongoDB FAILED");
  console.log(err.message);
});

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());
app.use(limiter);
app.use(helmet());
app.use(hpp());

app.get('/home', loadUser, (req, res) => {
    res.render('home', {
        title: 'My URL Shortener',
        message: 'Welcome to my URL Shortener!'
    });
});

app.get('/login', loadUser, (req, res) => {
    res.render('login', { title: 'Login' });
});

app.get('/signup', loadUser, (req, res) => {
    res.render('signup', { title: 'Create Account' });
});

app.use('/', urlRoutes)
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.use(globalErrorHandler)

const server = app.listen(3000, () => {
    console.log("Server running on port 3000");
});

process.on('unhandledRejection', (err) => {
    console.log('UNHANDLED REJECTION! Shutting down...');
    console.log(err.name, err.message);

    server.close(() => {
        process.exit(1);
    });
});