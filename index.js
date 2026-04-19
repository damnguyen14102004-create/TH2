const express = require('express');
const app = express();
const port = 4000;

// cho phép truy cập thư mục public
app.use(express.static('public'));

// route trang chủ
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// route about
app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/public/about.html');
});

// route contact
app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/public/contact.html');
});

// route post
app.get('/post', (req, res) => {
    res.sendFile(__dirname + '/public/post.html');
});

// chạy server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});