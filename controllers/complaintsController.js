import Complaint from '../models/complaint.model.js';

export const submitComplaint = async (req, res) => {
    const { category, message } = req.body;
    
    console.log('Received form data:', { category, message });

    try {
        const newComplaint = new Complaint({ category, message });
        await newComplaint.save();
        console.log('Complaint saved successfully:', newComplaint);
        res.redirect('/?success=true');
    } catch (error) {
        console.error('Error saving complaint to DB:', error.message);
        res.status(500).send('Error sending complaint: ' + error.message);
    }
};

export const checkAdminPassword = (req, res, next) => {
    const { password } = req.body;
    if (password === process.env.ADMIN_PASSWORD) {
        next();
    } else {
        res.status(403).json({ error: 'Incorrect password' });
    }
};

export const getComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ createdAt: -1 });
        res.status(200).json(complaints);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching complaints' });
    }
};
