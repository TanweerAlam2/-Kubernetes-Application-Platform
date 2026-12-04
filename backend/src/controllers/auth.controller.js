import {AuthService} from '../services/auth.service.js';import {success} from '../utils/response.js';
export const AuthController={register:async(req,res)=>success(res,await AuthService.register(req.body),'Account created',201),login:async(req,res)=>success(res,await AuthService.login(req.body),'Signed in')}
