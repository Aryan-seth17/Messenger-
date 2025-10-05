import mongooose, {Schema, Document} from "mongoose";

export interface Massege extends Document {
    content:string;
    createdAt:Date
}

const MassegeSchema:Schema<Massege> = new Schema({
    content:{
        type:String,
        require:true 
    },
     createdAt:{
        type: Date,
        required:true,
        default:Date.now
    }
})

export interface User extends Document {
    username:string;
    email:string;
    password:string;
    verifyCode:string;
    verifyCodeExpiry:Date;
    isVerified:boolean;
    isAcceptingMassege:boolean;
    massages:Massege[]
}

const UserSchema:Schema<User> = new Schema({
    username:{
        type:String,
        require:[true,"Username is required"],
        trim:true,
        unique:true
    },
     email:{
        type: String,
        required:[true,"Email is required"],
        unique:true,
    },password:{
        type: String,
        required:[true,"Passward is required"],
        unique:true,
    },verifyCode:{
        type: String,
        required:[true,"Very cod is required"]
    },verifyCodeExpiry:{
        type: Date,
        required:[true,"verify Code Expiry is required"]
    },isVerified:{
        type: Boolean,
        default:false
    },isAcceptingMassege:{
        type: Boolean,
        default:false
    },massages: [MassegeSchema]
})


const UserModel = (mongooose.models.User as mongooose.Model<User>) || mongooose.model<User>("User", UserSchema)

export default UserModel