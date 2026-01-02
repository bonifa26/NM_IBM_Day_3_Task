const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const bookRoutes = require('./routes/books');
app.use('/api', bookRoutes);

app.get('/', (req, res) => {
    res.send('Library Record Management API Running');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
