import express from 'express';
import { submitComplaint, checkAdminPassword, getComplaints } from '../controllers/complaintsController.js';

const router = express.Router();

router.post('/submit', submitComplaint);

router.get('/complaint', (req, res) => {
    res.sendFile('complaint.html', { root: 'public' });
});

router.post('/admin', checkAdminPassword, getComplaints);


export default router;
