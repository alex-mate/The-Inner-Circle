const dbmessage = require("../db/messageQueries");

async function getIndex(req, res, next) {
    try {
        const allMessages = await dbmessage.getAllMessages();
        // Keep author identity and timestamp out of view data for non-members.
        const messages = req.user && req.user.is_member ? allMessages : allMessages.map(({ id, title, content }) => ({ id, title, content }));
        res.render("index", { messages });
    } catch (err) { return next(err); }
}

module.exports = { getIndex };
