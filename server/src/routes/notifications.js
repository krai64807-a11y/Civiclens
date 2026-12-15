import {Router} from 'express'; import {Notification} from '../models.js'; import {protect} from '../middleware.js'; const r=Router();
r.get('/',protect,async(q,s,n)=>{try{s.json(await Notification.find({user:q.user.id}).sort({createdAt:-1}).limit(50))}catch(e){n(e)}});
r.patch('/:id/read',protect,async(q,s,n)=>{try{let x=await Notification.findOneAndUpdate({_id:q.params.id,user:q.user.id},{readAt:new Date()},{new:true});if(!x)return s.status(404).json({message:'Not found'});s.json(x)}catch(e){n(e)}});export default r;
