import express from "express";
const router = express.Router();

import { registerAPI, loginAPI } from "../security/auth.security.js";

router.post("/register", registerAPI);
router.post("/login", loginAPI);

export default router;