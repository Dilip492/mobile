import { Router } from "express";

import { createProduct } from "../controller/Admin.controller.js";
import { protectRoute, AdminOnly } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();


router.use(protectRoute, AdminOnly);

router.post("/Products", upload.array("images", 5), createProduct);



export default router;
