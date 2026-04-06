import { Router } from "express";
import { registerUser, loginUser, logout, refreshToken, changePassword, changeUserDetails, deleteUser, getUsersList, getSingleUser, changeStatus } from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/authenticate.middleware.js";
import {authorize} from "../middlewares/authorize.middleware.js";

const router = Router();

router.route("/register").post(verifyJWT, authorize("admin"),registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, authorize("admin", "analyst", "viewer"), logout);
router.route("/refreshToken").post(verifyJWT, authorize("admin", "analyst", "viewer"), refreshToken);
router.route("/changePassword").patch(verifyJWT, authorize("admin", "analyst", "viewer"), changePassword);
router.route("/changeUserDetails").patch(verifyJWT, authorize("admin", "analyst", "viewer"), changeUserDetails);
router.route("/deleteUser").delete(verifyJWT, authorize("admin"), deleteUser);
router.route("/getUsersList").get(verifyJWT, authorize("admin"), getUsersList);
router.route("/getSingleUser").get(verifyJWT, authorize("admin"), getSingleUser);
router.route("/changeStatus").patch(verifyJWT, authorize("admin"), changeStatus);







export default router