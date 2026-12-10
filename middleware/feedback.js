// One-time messages stored in the existing session, not in the URL.
function feedback(req, res, next) {
    res.locals.feedback = req.session.feedback || null;
    if (req.session.feedback) delete req.session.feedback;
    res.locals.errors = [];
    res.locals.values = {};
    res.locals.user = req.user ? {
        id: req.user.id,
        first_name: req.user.first_name,
        last_name: req.user.last_name,
        is_member: req.user.is_member,
        is_admin: req.user.is_admin
    } : null;
    next();
}

function setFeedback(req, type, message) {
    req.session.feedback = { type, message };
}

module.exports = { feedback, setFeedback };
