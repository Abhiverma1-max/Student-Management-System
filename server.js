const express = require('express');
const mongoose = require('mongoose')
const student = require('./model/student');
const session = require('express-session');

const app = express();
const port = 1234;

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true
}));

const mongoURI = 'mongodb://127.0.0.1:27017/student_stored';

mongoose.connect(mongoURI)
    .then(() => console.log('Connect to MongoDB successfully!'))
    .catch((err) => console.log('MongoDB connection error:', err));

app.get('/', (req, res) => {
    res.render('login');
});

app.get('/enroll', (req, res) => {
    res.render('index');
})

app.post('/enroll', async (req, res) => {
    try {
        const { name, email, contact, gender, country, dob, address, course, password } = req.body;
        const newStudent = new student({ name, email, contact, gender, country, dob, address, course, password });
        await newStudent.save();
        res.render('success', { student: newStudent });
    } catch (error) {
        console.error('error saving data:', error);
        res.status(500).send('An error occured while  fetching the data.')

    };
});

app.get('/students', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect('/');
    }

    try {
        const allStudents = await student.find();
        res.render('student', { student: allStudents })
    } catch (error) {
        console.error('error fetching data', error);
        res.status(500).send('Error');
    }
});


app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await student.findOne({ email: email });
        if (!user) {
            return res.send(`<div class="container" style=" margin: 100px auto; background-image: radial-gradient(rgb(22, 237, 151), rgb(36, 187, 167)); width: 700px; height: auto; padding: 20px;">
        <h1>User Not Found</h1>
        <p>This Email is not Exists. Please Create a User-Account First.</p>
        <a href="/" style="color: blue; font-weight: 700;" ><i>-Go Back Login Page</i></a>
    </div>`);
        }
        if (user.password === password) {


            req.session.userId = user._id;
            req.session.userEmail = user.email;


            res.redirect('/dashboard');
        } else {
            res.send(`<div class="container" style=" margin: 100px auto; background-image: radial-gradient(rgb(22, 237, 151), rgb(36, 187, 167)); width: 700px; height: auto; padding: 20px;">
        <h1>Password Incorrect</h1>
        <p>Password Incorrect. Please Enter a Valid Password.</p>
        <a href="/" style="color: blue; font-weight: 700;" ><i>-Go Back Login Page</i></a>
    </div>`);
        }
    } catch (error) {
        console.log('Login error:', error);
        res.send('Server Error ');
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

app.get('/dashboard', (req, res) => {

    // ✅ YAHAN CHECK LAGAO
    if (!req.session.userId) {
        return res.redirect('/');
    }

    res.render('checklogin');
});





app.post('/delete/:id', async (req, res) => {
    try {
        await student.findByIdAndDelete(req.params.id);
        res.redirect('/students');
    } catch (error) {
        console.log('error deleting students:', error);
        res.send(500).send('error deleting the record.')
    };
});

app.listen(port, () => {
    console.log('App run');
});