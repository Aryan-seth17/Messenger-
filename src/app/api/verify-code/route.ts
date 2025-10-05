import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";


export async function POST(request:Request) {
    await dbConnection()
    try {
      const {username, code} =  await request.json()

      const decodedUsername = decodeURIComponent(username) // decodedUsername milega

     const user = await username.findOne({username:decodedUsername})
     if (!user) {
        return Response.json({
            success:false,
            massage:"user not Found"
        },
        {status:500})
     }

     const isCodeValid = user.verifyCode === code
     const isCodeExpired = new Date(user.verifyCodeExpiry)>new Date()

     if(isCodeValid && isCodeExpired){
        user.isCodeValid = true
        await user.save()
        return Response.json({
            success:true,
            massage:"Acc Verifyde Sussesfully"
        },
        {status:200})
     }else if(!isCodeExpired){
        return Response.json({
            success:false,
            massage:"Verification cod has expired plese sign up again"
        },
        {status:400})
     }else{
         return Response.json({
            success:false,
            massage:"incorrect veification cod"
        },
        {status:400})
     }

    } catch (error) {
        console.error("Error Verifying User", error)
        return Response.json({
            success:false,
            massage:"Error Cheking verify user"
        },
        {status:500}
    )
    }
    
}