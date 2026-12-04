export function validateBody(validator){return(req,res,next)=>{const errors=validator(req.body||{});if(errors.length)return res.status(400).json({success:false,message:errors[0],errors});next()}}
