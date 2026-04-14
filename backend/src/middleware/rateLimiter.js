import rateLimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {

try{
   const { success } = await rateLimit.limit;
}
catch(err){

}
}

export default rateLimiter;