import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/option";
import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";   // user provide by next-auth
import mongoose from "mongoose";


export async function DELETE(request:Request, {params}:{params:{messageid:string}}) {

   const massageId = params.messageid
    await dbConnection()

     const sessino =await getServerSession(authOptions)
     const user = sessino?.user as User

     if (!sessino || !sessino.user){
        return Response.json({
            success:false,
            message:"NOt Authenticated "
        },{status:401})
     }
     try {
        const updateResult = await UserModel.updateOne(
            {_id:user._id},
            {$pull:{massages:{id:massageId}}}
        )
        if (updateResult.modifiedCount === 0) {
            return Response.json({
            success:false,
            message:"Massage Not Found Or Alredy deleted"
        },{status:404})
        }
        return Response.json({
            success:true,
            message:"massage Deleted SucssesFuly"
        },{status:200})
     } catch (error) {
        return Response.json({
            success:false,
            message:"Error Deleting Massage"
        },{status:500})
     }
     
}