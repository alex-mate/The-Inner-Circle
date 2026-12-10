const db = require("../db/userQueries");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const passport = require("../config/passport");
const { setFeedback } = require("../middleware/feedback");

function getSignUp(req, res) {
    res.render("sign-up");
}

async function postSignUp(req, res, next) {
    const body = req.body || {};
    const values = {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email
    };
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("sign-up", {
            errors: errors.array().map(error => error.msg), values
        });
    }
    try {
        const existingUser = await db.getUserByEmail(req.body.email);
        if (existingUser) {
            return res.status(400).render("sign-up", {
                errors: ["Email address is already registered."], values
            });
        }
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        await db.createUser({ ...values, password_hash: hashedPassword });
        setFeedback(req, "success", "Account created successfully. You can now log in.");
        return res.redirect("/log-in");
    } catch (err) {
        if (err.code === "23505") {
            return res.status(400).render("sign-up", {
                errors: ["Email address is already registered."], values
            });
        }
        return next(err);
    }
}

function getLogin(req, res) {
    res.render("login");
}

function postLogin(req, res, next) {
    const values = { email: (req.body || {}).email };
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).render("login", {
            errors: errors.array().map(error => error.msg), values
        });
    }
    // Passport verifies credentials; req.logIn creates the authenticated session.
    passport.authenticate("local", (err, user) => {
        if (err) return next(err);
        if (!user) {
            return res.status(401).render("login", {
                errors: ["Incorrect email or password."], values
            });
        }
        req.logIn(user, (err) => {
            if (err) return next(err);
            setFeedback(req, "success", "Welcome back. You are now signed in.");
            return res.redirect("/");
        });
    })(req, res, next);
}

function postLogOut(req, res, next) {
    req.logout((err) => {
        if (err) return next(err);
        setFeedback(req, "success", "You have been signed out.");
        return res.redirect("/");
    });
}

module.exports = { getSignUp, postSignUp, getLogin, postLogin, postLogOut };
