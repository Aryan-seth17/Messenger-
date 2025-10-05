import { resend } from "@/lib/resend";
import { ApiResponce } from "@/types/ApiResponse";
import  VerificationEmail  from "../../emails/VerificationEmail"
import { success } from "zod";

export async function sendVerificationCod(
    email:string,
    username:string,
    verifyCode:string
):Promise<ApiResponce> {
    try {
        await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello world',
    react: VerificationEmail({ username,otp:verifyCode }),
        });

         return{success:true, massage:'verification cod send successfuly'}
    } catch (emailError) {
        console.error("Error sending verification cod email", emailError)
        return{success:false, massage:'falid to send verification cod'}
        
    }
}