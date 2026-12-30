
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

exports.studentServices = (req, res) => {
    res.render('student-services', {
        title: 'Student Services'
    });
};
