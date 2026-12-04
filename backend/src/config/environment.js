import dotenv from 'dotenv';dotenv.config();
const env={nodeEnv:process.env.NODE_ENV||'development',port:Number(process.env.PORT||5000),databaseUrl:process.env.DATABASE_URL||'postgres://postgres:postgres@localhost:5432/employee_platform',jwtSecret:process.env.JWT_SECRET||'development-only-change-this-secret-please',jwtExpiresIn:process.env.JWT_EXPIRES_IN||'8h',corsOrigin:process.env.CORS_ORIGIN||'*',dbPoolMax:Number(process.env.DB_POOL_MAX||10)};
if(env.nodeEnv==='production' && env.jwtSecret.length<32)throw new Error('JWT_SECRET must be at least 32 characters in production');
export default env;
