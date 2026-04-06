import { Router } from "express";
import { totalIncome, totalExpense, netBalance, categoryWiseTotal, recentActivity, viewTrends } from "../controllers/summary.controller.js";
import { verifyJWT } from "../middlewares/authenticate.middleware.js";
import {authorize} from "../middlewares/authorize.middleware.js";

const router = Router();

router.route("/totalIncome").get(verifyJWT, authorize("admin", "analyst"), totalIncome);
router.route("/totalExpense").get(verifyJWT, authorize("admin", "analyst"), totalExpense);
router.route("/netBalance").get(verifyJWT, authorize("admin", "analyst"), netBalance);
router.route("/categoryWiseTotal").get(verifyJWT, authorize("admin", "analyst"), categoryWiseTotal);
router.route("/recentActivity").get(verifyJWT, authorize("admin", "analyst"), recentActivity);
router.route("/viewTrends").get(verifyJWT, authorize("admin", "analyst"), viewTrends);


export default router;