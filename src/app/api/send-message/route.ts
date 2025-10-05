import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { Massege } from "@/model/User";
import { success } from "zod";

export async function POST(request:Request) {
    await dbConnection()

   const {username, content} = await request.json()
   try {
    const user = await UserModel.findOne({username})

    if (!user) {
        return Response.json({
            success:false,
            massage:"User not found"
        },{status:404});
    }

    if (!user.isAcceptingMassege){
         return Response.json({
            success:false,
            massage:"User  is not accepting massages"
        },{status:403})
    }
    const newMassage = {content, createdAt:new Date()}
    user.massages.push(newMassage)
    await user.save()

   } catch (error) {
    console.log("Error adding Massages", error)
     return Response.json({
            success:false,
            massage:"Internal erorr false"
        },{status:401})
    
   }
 }