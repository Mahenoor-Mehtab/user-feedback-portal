import dbConnect from "@/lib/db";
import UserModel from "@/model/User";
import bcrypt from 'bcrypt'

import { sendVerificationEmail } from "@/helper/sendVerificationEmail";

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password } = await request.json();
    const existingVerifiedByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingVerifiedByUsername) {
      return Response.json(
        {
          success: false,
          message: "Username is already taken",
        },
        { status: 400 }
      );
    }
    const existingUserByEmail = await UserModel.findOne({ email });
 const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserByEmail) {
         if(existingUserByEmail.isVerified){
            return Response.json({
                success:false,
                message:"User already exist with this email"
            }, {status:400})
         }
         else{
            const hashedPassword = await bcrypt.hash(password,10);

            existingUserByEmail.password = hashedPassword;
            existingUserByEmail.verifyCode= verifyCode;
            existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000)
 await existingUserByEmail.save();

         }
      
    } else {
      const hasedPassword = await bcrypt.hash(password, 10);
      console.log("password",hasedPassword);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);
      const newUser = new UserModel({
        username,
        email,
        password: hasedPassword,
        verifyCode,
        verifyCodeExpiry: expiryDate,
        isVerified: false,
        isAccedtingMessage: true,
        messages: [],
      });

      await newUser.save();
    }

    // send verification email
  const emiailResponse = await sendVerificationEmail(
    email, username,  verifyCode
  )

    return Response.json(
      {
        success: true,
        message: "User registered successfully. Please verify your email.",
      },
      { status: 201 }
    );


  } catch (error) {
    console.error("Error registering user", error);
    return Response.json(
      {
        success: false,
        message: "Error registering user",
      },
      {
        status: 500,
      }
    );
  }
}

// ALOGORITH FOR THIS AUTHETICATION:
// if existingUserByEmail EXIST THEN{
//      if existinguserbyemail.isVerified then 
//             success : false
//     else:
//        Save teh updated user:
//     END IF
// }
// else{
    // create a new user with the provided details
    // save the new user
// }