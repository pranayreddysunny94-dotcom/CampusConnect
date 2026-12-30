const express = require('express');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(
    '/vendor/bootstrap',
    express.static(
        path.join(__dirname, 'node_modules/bootstrap/dist')
    )
);

const universityRoutes = require('./routes/universityRoutes');
const academicRoutes = require('./routes/academicRoutes');
const studentRoutes = require('./routes/studentRoutes');

app.use('/', universityRoutes);
app.use('/', academicRoutes);
app.use('/', studentRoutes);

app.use((req, res) => {
    res.status(404).render('not-found', {
        title: 'Page Not Found'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`CampusConnect running on port ${PORT}`);
});