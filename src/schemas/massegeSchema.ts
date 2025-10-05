import { Content } from 'next/font/google'
import {z} from 'zod'


export const MassegeSchwma = z.object({
    Content: z
    .string()
    .min(10, {message:'Content must be at least  of 10 charecter'})
    .max(300, {message:'Content must not longer than 300 charecter'})
})