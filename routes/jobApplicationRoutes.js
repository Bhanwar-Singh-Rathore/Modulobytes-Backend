import express from 'express'
import { createApplication, getAllApplications, updateApplicationStatus } from '../controllers/jobApplication.js';
import authenticate from "../middleware/index.js";
const router = express.Router();

router.get('/applications',authenticate,getAllApplications);
router.post('/applications',createApplication)
router.put('/applications/:id/status',updateApplicationStatus)


export default router;