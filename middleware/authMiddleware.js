const { setFeedback } = require("./feedback");

function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) return next();
    setFeedback(req, "error", "Please log in to continue.");
    return res.redirect("/log-in");
}

function isMember(req, res, next) {
    if (!req.isAuthenticated()) return isAuthenticated(req, res, next);
    if (req.user.is_member) return next();
    setFeedback(req, "error", "Club membership is required for this action.");
    return res.redirect("/");
}

function isAdmin(req, res, next) {
    if (!req.isAuthenticated()) return isAuthenticated(req, res, next);
    if (req.user.is_member && req.user.is_admin) return next();
    setFeedback(req, "error", "Administrator access is required for this action.");
    return res.redirect("/");
}

module.exports = { isAuthenticated, isMember, isAdmin };
