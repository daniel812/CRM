import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import amenityRoutes from './routes/amenityRoutes';
import leadRoutes from './routes/leadRoutes';
import propertyRoutes from './routes/propertyRoutes';
import adminRoutes from './routes/adminRoutes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 60 * 1000, limit: 150 }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api', propertyRoutes);
app.use('/api', amenityRoutes);
app.use('/api', leadRoutes);
app.use('/api', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
