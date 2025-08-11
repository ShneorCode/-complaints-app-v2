import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/connect.js';
import complaintsRoutes from './routes/complaints.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

app.use('/', complaintsRoutes);

app.get('/', (req, res) => {
    res.sendFile('index.html', { root: 'public' });
});

app.use((req, res) => {
    res.status(404).send('Page not found!');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

export default app;
