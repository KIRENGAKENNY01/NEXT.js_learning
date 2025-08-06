
"use client"
import { useRouter } from "next/navigation"

export default function About(){

    const router = useRouter();

    return(
   <div className="flex flex-col gap-10 items-center">
    <h1 className="text-[100px] text-center ">About us</h1>
    <button onClick={()=> router.push("/")} className="bg-blue-500 text-white p-4 rounded-lg mb-20 hover:bg-blue-700 hover:font-semibold" >Go home</button>
   </div>
    )
     

}