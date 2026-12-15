import multer from 'multer'; import fs from 'fs'; import path from 'path'; fs.mkdirSync('uploads',{recursive:true});
const storage=multer.diskStorage({destination:(_q,_f,cb)=>cb(null,'uploads'),filename:(_q,f,cb)=>cb(null,Date.now()+'-'+Math.round(Math.random()*1e9)+path.extname(f.originalname).toLowerCase())});
export const upload=multer({storage,limits:{fileSize:Number(process.env.MAX_UPLOAD_MB||6)*1024*1024},fileFilter:(_q,f,cb)=>['image/jpeg','image/png','image/webp'].includes(f.mimetype)?cb(null,true):cb(new Error('Only JPG, PNG and WEBP images allowed'))});
