import { Router } from "express";
import { addRecord, editRecord, deleteRecord, fetchSingleRecord, fetchRecords } from "../controllers/finance_records.controller.js";
import { verifyJWT } from "../middlewares/authenticate.middleware.js";
import {authorize} from "../middlewares/authorize.middleware.js";

const router = Router();

router.route("/addRecord").post(verifyJWT, authorize("admin"), addRecord);
router.route("/editRecord").patch(verifyJWT, authorize("admin"), editRecord);
router.route("/deleteRecord").delete(verifyJWT, authorize("admin"), deleteRecord);
router.route("/fetchSingleRecord").get(verifyJWT, authorize("admin"), fetchSingleRecord);
router.route("/fetchRecords").get(verifyJWT, authorize("admin"), fetchRecords);

export default router;