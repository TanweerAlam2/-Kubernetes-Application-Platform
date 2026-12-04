import {checkDatabase} from '../config/database.js';
export async function health(req,res){try{await checkDatabase();res.status(200).json({success:true,status:'ok',database:'ok',timestamp:new Date().toISOString()})}catch{res.status(503).json({success:false,status:'degraded',database:'unavailable'})}}
