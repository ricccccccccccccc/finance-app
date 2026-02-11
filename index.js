const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('YOUR_MONGODB_CONNECTION_STRING')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
