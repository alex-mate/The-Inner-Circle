const db = require("../db/messageQueries");
const { validationResult } = require("express-validator");
const { setFeedback } = require("../middleware/feedback");

function getNewMessage(req, res) {
    res.render("new-message");
}

async function postNewMessage(req, res, next) {
    const body = req.body || {};
    const values = { title: body.title, content: body.content };
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("new-message", {
            errors: errors.array().map(error => error.msg), values
        });
    }
    try {
        await db.createMessage({ user_id: req.user.id, ...values });
        setFeedback(req, "success", "Message published. Your thoughts have been shared.");
        return res.redirect("/");
    } catch (err) { return next(err); }
}

async function postDeleteMessage(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
            setFeedback(req, "error", "Invalid message ID.");
            return res.redirect("/");
        }
        const deleted = await db.deleteMessage(id);
        setFeedback(req, deleted ? "success" : "error", deleted ? "Message deleted successfully." : "That message no longer exists.");
        return res.redirect("/");
    } catch (err) { return next(err); }
}

module.exports = { getNewMessage, postNewMessage, postDeleteMessage };
