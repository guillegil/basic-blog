// src/app.ts
import express from 'express';
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Serve static files
// app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../public')));


app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.json()); // Parse JSON data

// Custom route for login page
app.get('/login', (request, response) => {
    response.sendFile(path.join(__dirname, '../public/pages/auth/login.html'));
});

app.post('/login', (request, response) => {
    const { username, password } = request.body;
    
    console.log('Login attempt:', { username, password });
    
    // For now, just redirect back to login with a message
    // Later, this will check against your database
    if (username === 'admin' && password === 'password') {
        // Success - redirect to dashboard
        response.redirect('/dashboard');
    } else {
        // Failure - redirect back to login
        response.redirect('/login?error=invalid');
    }
});

app.get('/dashboard', (req, res) => {
    res.send('<h1>Welcome to Dashboard!</h1><a href="/login">Logout</a>');
    // Later: res.sendFile(path.join(__dirname, '../public/pages/blog/dashboard.html'));
});

app.get('/signup', (request, response) => {
    response.sendFile(path.join(__dirname, '../public/pages/auth/signup.html'));
});

// API routes (commented out for now)
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/blog', require('./routes/blog'));

// Catch-all route
// app.get('*', (req, res) => {
//   res.status(404).sendFile(path.join(__dirname, '../public/404.html'));
// });

// 🚀 START THE SERVER HERE
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📄 Login page: http://localhost:${PORT}/login`);
});