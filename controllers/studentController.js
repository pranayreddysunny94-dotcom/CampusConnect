
const events = require('../data/events');

exports.registration = (req, res) => {
    const event = events.find(
        item => item.eventId === req.params.eventId
    );

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Event Not Found'
        });
    }

    res.render('registration', {
        title: 'Student Registration',
        event: event
    });
};

exports.submitRegistration = (req, res) => {
    const event = events.find(
        item => item.eventId === req.params.eventId
    );

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Event Not Found'
        });
    }

    if (event.status !== 'Open') {
        return res.status(400).render('registration', {
            title: 'Student Registration',
            event: event,
            error: 'Registration is closed for this event.'
        });
    }

    const student = {
        name: req.body.studentName,
        hallTicket: req.body.hallTicket,
        department: req.body.department,
        email: req.body.email
    };

    res.render('registration-confirmation', {
        title: 'Registration Confirmation',
        event: event,
        student: student
    });
};

exports.studentServices = (req, res) => {
    res.render('student-services', {
        title: 'Student Services'
    });
};
