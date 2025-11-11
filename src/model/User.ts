import mongoose , {Schema , Document} from "mongoose";


export interface Message extends Document{
    content: string ;
    createdAt:Date
}

const MessageSchema : Schema<Message> = new Schema({
    content: {
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now
    }
})

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry:Date;
    isVerified: boolean
    isAccedtingMessage: boolean;
    messages: Message[]
}

const UserSchema : Schema<User>= new Schema({
    username: {
        type:String,
        required:[true , "Username is required"],
        trim:true,
        unique:true
    },
    email:{
        type:String,
        required:[true , "Email is required"],
         unique:true,
         match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/ , 'please use a valid email address']
    },
    password:{
        type:String,
        required:[true, "Password is required"]
    },
    verifyCode:{
        type:String,
        required:[true, "Verify code  is required"]
    },
     verifyCodeExpiry:{
        type:Date,
        required:[true, "Verify code expiry is required"]
     },
     isVerified:{
        type:Boolean,
        default:false

     },
     isAccedtingMessage:{
        type:Boolean,
        default:true
     },
     messages:[MessageSchema]

})

//   basically isme do braket is liye kiye ki first check karega ki agr pagale se model h wahi use kar nhi to create ho jaye user model
const UserModel = ( mongoose.models.User as mongoose.Model<User>) || ( mongoose.model<User>("User" , UserSchema))


export default UserModel