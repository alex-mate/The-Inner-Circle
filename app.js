require("dotenv").config();

const express = require("express");
const app = express();
const path = require("node:path");
const authRouter = require("./routes/authRouter");
const passport = require("./config/passport");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const pool = require("./db/pool");
const indexRouter = require("./routes/indexRouter");
const membershipRouter = require("./routes/membershipRouter");
const messageRouter = require("./routes/messageRouter");
const { feedback } = require("./middleware/feedback");


app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
    req.body = req.body || {};
    next();
});
app.use(express.static(path.join(__dirname,"public")));

app.use(session({
    store: new pgSession({
        pool: pool,
        createTableIfMissing: true
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax" }
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(feedback);

app.use("/", indexRouter);
app.use("/",authRouter);
app.use("/",membershipRouter);
app.use("/", messageRouter);




app.use((req, res) => {
    res.status(404).render("error", {
        status: 404, heading: "This door is closed", message: "The page you are looking for could not be found."
    });
});

app.use((err, req, res, next) => {
    console.error(err);
    if (res.headersSent) return next(err);
    res.status(500).render("error", {
        user: res.locals.user || null, feedback: null, errors: [], values: {},
        status: 500, heading: "Something went wrong", message: "Please try again in a moment."
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error){
        throw error;
    }
    console.log(`Server is running on port ${PORT}`);
})