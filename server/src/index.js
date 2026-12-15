import 'dotenv/config'; import express from 'express'; import mongoose from 'mongoose'; import cors from 'cors'; import helmet from 'helmet'; import rateLimit from 'express-rate-limit'; import path from 'path'; import {fileURLToPath} from 'url';
import auth from './routes/auth.js'; import issues from './routes/issues.js'; import ai from './routes/ai.js'; import dashboard from './routes/dashboard.js'; import notifications from './routes/notifications.js';
const app=express(), dir=path.dirname(fileURLToPath(import.meta.url));
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}})); app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'})); app.use(express.json({limit:'1mb'}));
app.use('/uploads',express.static(path.resolve(dir,'../uploads'))); app.use('/api',rateLimit({windowMs:900000,limit:250}));
app.get('/api/health',(_q,s)=>s.json({status:'ok',app:'CivicLens Advanced'}));
app.use('/api/auth',auth); app.use('/api/issues',issues); app.use('/api/ai',ai); app.use('/api/dashboard',dashboard); app.use('/api/notifications',notifications);
app.use((e,_q,s,_n)=>{console.error(e);s.status(e.status||500).json({message:e.message||'Server error'});});
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log('CivicLens API ready'))).catch(e=>{console.error(e);process.exit(1)});
