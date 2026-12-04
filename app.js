
const transactionRoutes = require('./src/routes/transactionRoutes');
const express = require('express');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./src/routes/authRoutes');
const errorHandler = require('./src/middlewares/errorHandler');

require('dotenv').config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Konfigurasi EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'pos-toko-bahagia-secret',
    resave: false,
    saveUninitialized: false
}));

// Halaman utama
app.get('/', (req, res) => {
    res.send('Aplikasi POS Toko Bahagia berhasil dijalankan!');
});

// Routes
app.use('/', authRoutes);
app.use('/kasir', transactionRoutes);

// Error Handler
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
