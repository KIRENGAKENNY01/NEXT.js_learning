
import { revalidatePath } from "next/cache"

type User={
    id:number
    name:string,

}

export default async function MockUser(){

    // await new Promise((resolve)=> setTimeout(resolve,2000) )
    const response = await fetch("https://688fbe49f21ab1769f8a00d4.mockapi.io/users")
    const data = await response.json()

    async function addUser(formData: FormData){
        "use server"
        const name = formData.get("name");
        const res = await fetch("https://688fbe49f21ab1769f8a00d4.mockapi.io/users",{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({name})
            
        } )
        const newUser= await res.json()
        revalidatePath("/mock-users")
        console.log(newUser)
        
    }

    return(
        <div className="py-4">
            <form action={addUser} className="mb-4 p-4 ">
                <input type="text" name="name" placeholder="Enter Name" required className="border p-2 mr-2 rounded placeholder:text-black-700"/>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add user</button>
            </form>
            <ul className="space-y-4 p-4">
                <h1 className="text-center m-2 font-semibold">Fetching Users using Server Component</h1>
                {data.map((user:User)=>(
            <li
            key={user.id}
            className="bg-[#fff] p-4 text-black rounded-lg "
            >
             Id: {user.id}   <br/>
             Name: {user.name} <br/>
            </li>
                ))}
            
            </ul>
        </div>

    )
}