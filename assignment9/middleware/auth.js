import jwt from "jsonwebtoken";

const auth = (req,res,next)=>{
    const token = req.headers.token;

    if(!token){
        return res.json({message:"Token required"})
    }

    jwt.verify(token, process.env.LOGIN_SECRET,
        (err, decoded)=>{
            if(err){
                return res.json({message:"Invalid token"})
            }

            req.userId = decoded.userId;
            next();
        }
    )
}

export default auth;
