const db = require("../db/userQueries");
const { setFeedback } = require("../middleware/feedback");

function getJoinClub(req, res) {
    if (req.user.is_member) {
        setFeedback(req, "info", "You are already a member of the Inner Circle.");
        return res.redirect("/");
    }
    res.render("join-club");
}

async function postJoinClub(req, res, next) {
    try {
        if (req.user.is_member) {
            setFeedback(req, "info", "You are already a member of the Inner Circle.");
            return res.redirect("/");
        }
        if (process.env.MEMBER_SECRET && (req.body || {}).password === process.env.MEMBER_SECRET) {
            await db.updateMembership(req.user.id);
            setFeedback(req, "success", "Welcome to the Inner Circle. Your membership is active.");
            return res.redirect("/");
        }
        return res.status(400).render("join-club", { errors: ["Incorrect membership passcode."] });
    } catch (err) { return next(err); }
}

function getJoinAdmin(req, res) {
    if (req.user.is_admin) {
        setFeedback(req, "info", "You already have administrator access.");
        return res.redirect("/");
    }
    res.render("join-admin");
}

async function postJoinAdmin(req, res, next) {
    try {
        if (req.user.is_admin) {
            setFeedback(req, "info", "You already have administrator access.");
            return res.redirect("/");
        }
        if (process.env.ADMIN_SECRET && (req.body || {}).password === process.env.ADMIN_SECRET) {
            await db.updateAdminStatus(req.user.id);
            setFeedback(req, "success", "Administrator access granted.");
            return res.redirect("/");
        }
        return res.status(400).render("join-admin", { errors: ["Incorrect administrator passcode."] });
    } catch (err) { return next(err); }
}

module.exports = { getJoinClub, postJoinClub, getJoinAdmin, postJoinAdmin };
