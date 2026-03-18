
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const notesRoutes = require('./routes/notes');

//create an instance of the express application
const app = express();

//middleware
app.use(express.json());
app.use((req,res,next) => {
    console.log(req.path, req.method);
    next();
});
app.use((req,res,next) => {
    console.log(req.path, req.method);
    next();
});

//remove basic route to test the server

//use the notes routes

app.use('/api/notes', notesRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT, () =>{
            console.log('Server is running on port',process.env.PORT);
        });
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:',error);
    });


app.get('/',(req,res) => {
    res.send('Hello World!');
});

app.listen(3000, () => {
    console.log('Server is running on port',process.env.PORT);
});