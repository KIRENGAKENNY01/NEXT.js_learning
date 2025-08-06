"use client"
import { useEffect, useState } from "react"

type User={
    id:number
    name:string,
    username:string,
    email:string,
    phone:string

}


export default function UsersClient() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading,setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(()=>{
        async function fetchUsers(){
            try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users")
            if(!response.ok) return setError("Failed to fetch Users")
             const data= await response.json()
             setUsers(data)   
            }
        catch(err){
        setError("Failed to fetch users")
        if( err instanceof Error){
        setError(`Failed to fetch users: ${err.message} `)
        }
        }
        finally{
       setLoading(false)
        }
        }
         fetchUsers();
    },[])

    if(loading) return <div>loading...</div>
    if(error) return <div>Error: {error}</div>

return (
<ul className="space-y-4 p-4">
    <h1 className="text-center m-2 font-semibold">Fetching Users using Client Component</h1>
    {users.map((user)=>(
        <li
        key={user.id}
        className="bg-[#fff] p-4 text-black rounded-lg "
        >
         Name: {user.name} <br/>
         Email: {user.email} <br/>
        </li>
    ))}

</ul>

)

}