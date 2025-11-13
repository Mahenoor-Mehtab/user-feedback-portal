import dbConnected from "@/lib/db";
import UserModel from "@/model/User";
// import {success, z} from 'zod'
// import { usernameValidation } from "@/schema/signUpSchema";


export async function POST(request: Request){
    await dbConnected();
    try{
       const {email , code} = await request.json();


    const user = await UserModel.findOne({email});
    if(!user){
        return Response.json({
            success:false,
            message:"User not found"
        },{
            status:404
        })
    }
     if(user.isVerified){
        return Response.json({
            success:true,
            message:"User already verified"
        },{
            status:200
        })
     }

     const isCodeValid = user.verifyCode === code;

     const isCodeNotExpired = new Date() < new Date(user.verifyCodeExpiry);

     if(!isCodeValid){
        return Response.json({
            success: false,
            message:"Invalid verification code"
        },{
            status:400
        })
     }

     if(!isCodeNotExpired){
        return Response.json({
            success:false,
            message:"Verification code has expired. Please sign up again"
        },{
            status: 400
        })
     }

     user.isVerified = true;
    //  user.verifyCode = undefined;
    // user.verifyCodeExpiry = undefined;

     await user.save();

     console.log("User veified successfully");
     return Response.json({
        success:true,
        message: "Account verified successfully! You can now login."
     },{
        status:200
     })

    }catch(error){
         console.error("❌ Error verifying code:user ", error);
     return    Response.json({
            success:false,
            message:"Error verifying"
        },
    {
        status:500
    })
    }
}