import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import {success, z} from 'zod'
import {userValidation} from "@/schemas/signUpSchema"


const usernameQuerySchema = z.object({
    username:userValidation
})

export async function GET(request:Request) {

    // if(request.method !=='GET'){   this Time do not need this check because Nod Js Do this by Defaule
    //     return Response.json({
    //             success:false,
    //             message:'Plz Uses GEt Method only'
    //         },{status:405}
    //     )
    // }
    await dbConnection()
    
    try {
        const {searchParams} = new URL(request.url)  // username ya kuch aur  url me hi ata hai like localhost 3000/username = hitesh phone = android
        const queryPram = {
            username:searchParams.get('username')
        }
        // validation by using Zod
        const result = usernameQuerySchema.safeParse(queryPram)

        if(!result.success){
            const usernameErrors = result.error.format().username?._errors || []
            return Response.json({
                success:false,
                message:usernameErrors?.length>0?usernameErrors.join(', '): 'Invailed qury prameters'
            },{status:400}
        )
        }
        const {username} = result.data

        const existingVerifiedUser = await UserModel.findOne({username, isVerified:true})
        if (existingVerifiedUser) {
            return Response.json({
                success:false,
                message:'username alredy teken'
            },{status:400}
        )}
         return Response.json({
                success:true,
                message:'username is Availebale'
            },{status:200})



    } catch (error) {
        console.error("Error Cheking usernamre", error)
        return Response.json({
            success:false,
            massage:"Error Cheking User Name"
        },
        {status:500}
    )
    }

}