const { Router } = require("express");
const authController = require("../controllers/authController");
const { signUpValidator, loginValidator } = require("../middleware/validators");
const { isAuthenticated } = require("../middleware/authMiddleware");
const authRouter = Router();

authRouter.get("/sign-up", authController.getSignUp);
authRouter.post("/sign-up", signUpValidator, authController.postSignUp);
authRouter.get("/log-in", authController.getLogin);
authRouter.post("/log-in", loginValidator, authController.postLogin);
authRouter.post("/log-out", isAuthenticated, authController.postLogOut);

module.exports = authRouter;
