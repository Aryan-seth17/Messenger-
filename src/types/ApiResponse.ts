import { Massege } from "@/model/User";

export interface ApiResponce {
    success:boolean;
    massage:string;
    isAccesptingMasege?:boolean;
    masseges?:Array<Massege>

}