


type User={
    id:number
    name:string,
    username:string,
    email:string,
    phone:string

}

export default async function UsersServer(){

    await new Promise((resolve)=> setTimeout(resolve,2000) )
    const response = await fetch("https://jsonplaceholder.typicode.com/users123")
    const data = await response.json()

    return(
        <ul className="space-y-4 p-4">
    <h1 className="text-center m-2 font-semibold">Fetching Users using Server Component</h1>
    {data.map((user:User)=>(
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