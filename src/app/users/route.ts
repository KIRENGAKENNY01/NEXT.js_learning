/* 
                    Welcome to Server Actions 
     
    As you know they help us create the backend of the application 

    When you want to create function for getting, posting ,deleting or updating
    you write:
    async function [GET | POST | UPDATE | DELETE]

    Below is an example for Getting and posting users using in-memory array 

*/


export const users = [
    {id:1,name:"John"},
    {id:2,name:"Kalisa"}
]

export async function GET(){
 return Response.json(users);
}

export async function POST(request:Request){
const user = await request.json()
const newUser = {
    id:users.length + 1,
    name: user.name
}
users.push(newUser)
return new Response(JSON.stringify(newUser),{
    headers:{
        "Content-Type":"application/json"
    },
    status:201
})
}