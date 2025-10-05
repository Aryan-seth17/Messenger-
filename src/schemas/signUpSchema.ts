import {email, z} from 'zod'


export const userValidation = z   
.string() 
.min(5,"Minimam length is 5 Charecter")
.max(25,"Maximam length is 25 Charecter")
.regex(/^[a-zA-Z0-9_]+$/, "User must not contain spesal Charecter")


export const signUpSchema = z.object({
    username: userValidation,
    email:z.string().email({message: 'invailed email address'}),
    password:z.string().min(6, "passward must be 6 charecter")
})

