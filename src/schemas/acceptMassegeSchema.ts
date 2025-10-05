import {z} from 'zod'


export const AcceptMassageSchema = z.object({
    accepMassages: z.boolean(),
})