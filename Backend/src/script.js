import express from 'express'
import AdminRoute from './routes/Admin.route.js'
import connectDB from './config/db.js';

const app = express();

const Port = 3000;


app.use(express.json());

connectDB();

app.use('/api/admin' , AdminRoute)



app.get('/', (req, res) => {
    res.send('express server is running...');
})

app.listen(Port, () => {
    console.log(`Server running on http://localhost:${Port}`);
})