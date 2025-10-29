import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import codes from "../../shared/statusCodes.js";
import response from "../../shared/messages.js";


/**
 * @routes - /api/auth/register
 * @access - public route
 * @description - New User Registration
 */

export async function registerAPI (req, res){
    const { username, email, password } = req.body;
    try{
        const existinguserCheck = await User.findOne({email});

        if(existinguserCheck){
            return res.status(codes.BADREQUEST).json({ message: response.USERACCOUNTEXISTS });
        }

        if(password.length < 6 ){
            return res.status(codes.BADREQUEST).json({message: response.PASSWORDLENGTHERROR});
        }

        const hashedPassword = await bcrypt.hash(password, Number(process.env.hashNumber));

        const newUser = User({ username, email, password: hashedPassword });
        await newUser.save();
        res.status(codes.CREATED).json({message: response.ACCOUNTCREATED});
    } catch(err){
        res.status(codes.SERVERERROR).json({message: response.SERVERERROR});
        console.log(err.message);
    }
}

/**
 * @routes - /api/auth/login
 * @access - public route
 * @description - User Login API
 */

export async function loginAPI(req, res){
    const { email, password } = req.body;

    try{
        const user = await User.findOne({email});

        if(!user){
            return res.status(codes.NOTFOUND).json({message: response.USERACCOUNTNOTFOUND});
        }

        const passwordCheck = await bcrypt.compare(password, user.password);

        if(!passwordCheck){
            return res.status(codes.UNAUTHORIZED).json({ message: response.CREDENTIALSMISMATCH });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email, username: user.username },
            process.env.JWTSECRET,
            {
                algorithm: "HS512",
                expiresIn: '1h'
            }
        );
        res.status(codes.SUCCESS).json({ message: response.LOGGEDIN, token: token });
    }catch(err){
        res.status(codes.SERVERERROR).json({ message: response.SERVERERROR });
    }
}