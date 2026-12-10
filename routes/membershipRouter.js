const { Router } = require("express");
const membershipController = require("../controllers/membershipController");
const membershipRouter = Router();
const { isAuthenticated, isMember } = require("../middleware/authMiddleware");

membershipRouter.get("/join-club",isAuthenticated,membershipController.getJoinClub);
membershipRouter.post("/join-club", isAuthenticated, membershipController.postJoinClub);
membershipRouter.get("/join-admin",isAuthenticated,isMember,membershipController.getJoinAdmin);
membershipRouter.post("/join-admin",isMember,membershipController.postJoinAdmin);
module.exports = membershipRouter;