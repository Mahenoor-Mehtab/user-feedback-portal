import {resend} from "@/lib/resend"
import VerificationEmail from "../../email/verificationEmail"
import { ApiResponse } from "@/type/apiResponses"

export async function sendVerificationEmail(
    email:string,
    username:string,
    verifyCode:string
): Promise<ApiResponse>{
    try{
            await resend.emails.send({
  from: process.env.SENDER_EMAIL!,
  to: email,
  subject: 'Mystry message | Verification code ',
  react: VerificationEmail({username , otp:verifyCode}),
});
        return {
            success: true , message: "Verification email send successfully"
        }
    }catch(emailError){
        console.error("Error sending verification email" , emailError)
        return {success : false, message:"Failed to send verification email"}
    }
}