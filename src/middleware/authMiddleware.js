import jwt from "jsonwebtoken";
import codes from "../../shared/statusCodes.js";
import response from "../../shared/messages.js";
import User from "../models/user.model.js";

export async function protect(req, res, next){
    let token;

    try{
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWTSECRET);
            req.user = await User.findById(decoded.userId).select("-password");

            if(!req.user){
                return res.status(codes.UNAUTHORIZED).json({ message: response.INVALIDTOKEN });
            }
            next();
        } else {
            return res.status(codes.UNAUTHORIZED).json({ message: response.INVALIDTOKEN });
        }
    }catch(err){
        res.status(codes.UNAUTHORIZED).json({ message: response.AUTHERROR });
    }
}