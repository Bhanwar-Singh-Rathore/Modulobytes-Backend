import express from 'express'
import { createApplication, getAllApplications } from '../controllers/jobApplication';
import authenticate from '../middleware';
const router = express.Router();

router.get('/applications',authenticate,getAllApplications);
router.post('/applications',createApplication)


export default router;