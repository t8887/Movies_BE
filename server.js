const express = require('express');
const app = express();
const cors = require('cors');
const port = 3000;      
const client = require('./utils/dbConnection.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());





app.use('/movies', require('./routes/movies.js'));
// app.use('/users', require('./routes/users.js'));

app.get('/test', (req, res) => {
    res.send('Hello World! This is the home page.');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});