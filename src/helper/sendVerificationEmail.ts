import { resend } from "@/lib/resend";
import VerificationEmail from "../../email/verificationEmail";
import { ApiResponse } from "@/type/apiResponses";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email, 
      subject: 'Mystry message | Verification code',
      react: VerificationEmail({ username, otp: verifyCode }),
    });

    if (error) {
      console.error("❌ Resend error:", error);
      return {
        success: false,
        message: error.message || "Failed to send verification email"
      };
    }

    console.log("✅ Email sent successfully! ID:", data?.id);
    return {
      success: true,
      message: "Verification email sent successfully"
    };

  } catch (emailError) {
    console.error("💥 Error:", emailError);
    return {
      success: false,
      message: "Failed to send verification email"
    };
  }
}