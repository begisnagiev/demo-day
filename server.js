const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));    

app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
});

app.post('/login', (req, res) => {
    const { login, parol } = req.body;

    if (login === 'admin' && parol === '12345') {
        res.send('Xush kelibsiz! Login muvaffaqiyatli.');
    } else {
        res.send('Login yoki parol xato!');
    }
}); 

app.listen(3000, () => {
    console.log('Server ishlayapti: http://localhost:3000');
});