require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Person = require('./models/person');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection error:", err));

// READ all people
app.get('/', async (req, res) => {
    try {
        const people = await Person.find();
        res.render('index', { people });
    } catch (err) {
        res.send('Error fetching people: ' + err.message);
    }
});

// CREATE new person
app.post('/add', async (req, res) => {
    try {
        const { name, age, favoriteFoods } = req.body;
        const foods = favoriteFoods ? favoriteFoods.split(',').map(f => f.trim()) : [];
        await Person.create({ name, age, favoriteFoods: foods });
        res.redirect('/');
    } catch (err) {
        res.send('Error adding person: ' + err.message);
    }
});

// UPDATE existing person
app.post('/edit/:id', async (req, res) => {
    try {
        const { name, age, favoriteFoods } = req.body;
        const foods = favoriteFoods ? favoriteFoods.split(',').map(f => f.trim()) : [];
        await Person.findByIdAndUpdate(req.params.id, { name, age, favoriteFoods: foods });
        res.redirect('/');
    } catch (err) {
        res.send('Error updating person: ' + err.message);
    }
});

// DELETE person
app.post('/delete/:id', async (req, res) => {
    try {
        await Person.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.send('Error deleting person: ' + err.message);
    }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
