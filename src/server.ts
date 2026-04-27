import express, { Request, Response } from 'express';
const app = express();

import apiRoutes from './routes/apiRoutes.js';

const PORT = 3000;

app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
    res.send('Health Check');
});

app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`Server started on PORT: ${PORT}`);
});

export default app;