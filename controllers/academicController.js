
const events = require('../data/events');

exports.events = (req, res) => {
    res.render('events', {
        title: 'Academic Events',
        events: events
    });
};

exports.eventDetails = (req, res) => {
    const event = events.find(
        item => item.eventId === req.params.eventId
    );

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Event Not Found'
        });
    }

    res.render('event-details', {
        title: 'Event Details',
        event: event
    });
};

exports.calendar = (req, res) => {
    res.render('calendar', {
        title: 'Academic Calendar'
    });
};
