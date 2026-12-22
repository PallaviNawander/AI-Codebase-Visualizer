import express from "express";
import { validateRepository, analyzeRepository, getRepositoryFileTree} from "../controllers/repositoryController.js";

const router = express.Router();

router.post("/validate", validateRepository);
router.post("/analyze",analyzeRepository);
router.post("/tree",getRepositoryFileTree);

export default router;