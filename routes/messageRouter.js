const { Router } = require("express");
const messageController = require("../controllers/messageController");
const messageRouter = Router();
const {validateMessage} = require("../middleware/validators");
const {isAuthenticated, isAdmin} = require("../middleware/authMiddleware");

messageRouter.get("/messages/new",isAuthenticated,messageController.getNewMessage);
messageRouter.post("/messages/new", isAuthenticated,validateMessage,messageController.postNewMessage);
messageRouter.post("/messages/:id/delete",isAdmin,messageController.postDeleteMessage);

module.exports = messageRouter;