import { Router } from "express";
import { registerAdmin, adminChangeStatus,addcategory, editCategory, deleteCategory, getSingleCategory, getAllCategories } from "../controllers/admin.controller.js";
import { verifyJWT } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router = Router();

router.route("/register_admin").post(registerAdmin);
router.route("/admin_change_status").patch(adminChangeStatus);
router.route("/add_category").post(verifyJWT, authorize("admin"), addcategory);
router.route("/edit_category").patch(verifyJWT, authorize("admin"), editCategory);
router.route("/delete_category").delete(verifyJWT, authorize("admin"), deleteCategory);
router.route("/fetch_all_categories").get(verifyJWT, authorize("admin"), getAllCategories);
router.route("/fetch_single_category").get(verifyJWT, authorize("admin"), getSingleCategory);



export default router;