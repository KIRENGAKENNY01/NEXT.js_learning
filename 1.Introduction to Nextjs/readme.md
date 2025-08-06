## ------------------------------------------------Nextjs-------------------------------------------------------------##

## Introduction
 Next.js is a react framework for building full stack web applications 

* It uses React for building user interfaces 
* Provides additional features that enable you to build production-ready applications 
* These features include routing, optimized rendering , data fetching , bundling , compiling and more
* You don't have to install additional packages as Next js provides everything you need 
* Opinions and conventions should be followed to implement this features 


## What we will cover

* How to setup a Next js 15 project from scratch 
* The ins and outs of Server and Client Components 
* How to use the new App Router for defining pages and layouts 
* How Nextjs handles navigation 
* Creating API routes 
* Data Fetching strategies 
* Data mutation with Server Actions 
* Authentication 



## 1.How to setup a Next.js 15 project from scratch 
You run this command 
## "npx create-next-app@latest"

You get this following files and folders:

my-next-app/
├── public/             # Stores static assets like images, icons, and fonts
├── styles/             # Contains global and component-specific CSS files
├── pages/              # Holds the app's route-based pages (e.g., index.js, about.js)
│   ├── _app.js         # Customizes the root App component (used to wrap pages)
│   ├── _document.js    # Allows customization of the HTML document structure
│   └── index.js        # The home page of the app (default route `/`)
├── .gitignore          # Specifies files/folders Git should ignore
├── package.json        # Lists project dependencies and scripts
├── README.md           # Basic information and instructions for the project
├── jsconfig.json       # Provides JS tooling support like path aliases (optional but common)
├── next.config.js      # Customizes the Next.js build and runtime behavior
├── node_modules/       # Contains all installed npm packages (auto-generated)
└── package-lock.json   # Locks the installed dependency versions for reproducibility



## 2.React Server Components 

React Server Components is a new architecture introduced by the React Team which was quickly embraced by Next.js 
The architecture introduces a new way of creating React components , splitting them into two types:
* Server Components 
    Example found in "app/components/greet.tsx"
* Client Components 
    Example found in "app/components/counter.tsx"

---The difference between Server components and Clients Components

___Server Components__

* rendered exclusively on the server                                                       
* never sent to the client                                                                             
* faster page loads                                                                                     
* can't use interactivity featuers like useState or useEffect                        
* Server components are the default         


___Client Components__

* rendered in the browser 
* rendered HTML once on the server 
* immediately see the pages's HTML content rather than a blank screen 
* can use state, effects  and browser-only APIs 
* add "use client" directive at the top of your file . That means where you see "use client" at the top it is a client component



---The use of Server components and Clients Components

___Server Components__

* fetching data                                                                                         
* accessing backend resources                                                                
* Keep sensitive information on the server 




___Client Components__

* interactivity and event listeners 
* using hooks like useState or useEffect 
* using browser-only APIs 




## 3. Routing

Next.js has a file-system based routing mechanism 
The way you organize your files and folders determines the routes of your application

___Routing Conventions__:

* all routes must be placed in the app folder 
* every file that represent a route should be named page.js or page.tsx 
* every folder corresponds to a  path segment in the browser URL 
  E.g: if you created  a folder named "Home/page.tsx" then in the broswer they will be "http://localhost:3000/Home"

----All examples are found in src/app folder 

1.Normal Routing 
Example is found in about folder 
In the browswer you can write "http://localhost:3000/about"

2.Concurrent Routing (When you create a route and want to create another route inside it )
Example is "blogs/firstBlog"



3.Dynamic Routing 
Dynamic Routing is when for example you have "http://localhost:3000/products/[id]" and there are many id that can be found 

In order to Implement it u create a folder you name it like "Products" and then create another folder and 
* first write curly braces "[]"

---Example is found in products folder and there is [id] folder 

--Run
You can write "http://localhost:3000/products/iPhone" 
In the place of Iphone you can write anything you want 

4.Group Routing 
This is when you want to group your related routes in 1 folder but you don't want the name of the folder to be visible in the url.
To create it  you create a folder and the naming convention is that you start with brackets " ("The-name-you-want") "

---Example:
In the folders I created in "src/app" folder 
there is one called "(auth)" where it groups related routes on Authentication 
Including:
*register
*login
*forgotPassword

---If you run the app you will see  and write 
"http://localhost:3000/register" it will work 



## 4. Layouts 

* Layouts allow you to define UI that is shared between multiple pages 
* Useful for elements like headers , footers or navigational menus that you want to appear consistently across different routes 
* When navigating btn pages that share a layout , only the page components  update - the layout doesn't re-render 
* This leads to improved performance and a smooth user experience 
* They also help reduce code duplication and improve the overall structure of your project 


---Example is found in layout.tsx (located app folder)  where
  we created "components/navigation.tsx"  and then used it in layout.tsx 
  this means that in every page of this project the Navigation compoenent will be seen 




## 5.Route Handlers 

* Route handlers allows you to create custom request handlers for your application 
* Unlike page routes which responds with HTML content , route handlers allows you to create RESTful endpoints 
* Gives you full control over the response without the need of a separate backend setup 
* Perfect for handling everyhthing  from form submissions and database queries to secure interactions with third-party APIs 
* By running server-side , they ensure sensitive information like API keys remains  protected 

## 6.Data Fetching

We are going to use JSON placeholder for data fetching api
Server components are the preferred choice for data fetching in Next.js 
* reduced bundle size 
* lower latency 
* improved SEO 
* direct access to backend resources 
* and the ability to secure sensitive data 

---Example of fetching data using Server components is found  in  
folder:"app/users-server"

---Here how it is done is that 
* In page.tsx you create an asynchronous function and use the fetch function
* And In terms of  error and loading you create a separate file for both "error.tsx" and "loading.tsx"

--Run
You can write "http://localhost:3000/users-server"



Use client component when 
* you need real time updates 
* when data depends on client-side interactions that can't be predicted Server-side

---Example of fetching data using Client components is found  in  

folder:"app/users-client"

--Run
You can write "http://localhost:3000/users-client"


## 7.Server Actions 

Server actions are asynchronous functions executed on the server 
They allow us to define and execute server-side logic directly from our components 
They are incredibly useful for handling form submissions, updating databases or any operation that requires server-side execution 

--Example found in 

folder:"app/users"

----YOU MUST CREATE A FOLDER AND THAT FOLDER THE FILE CREATED IS "route.ts" AND YOU CAN CONTINUE YOUR WAY


## 8.Authentication 

Tasks we will complete:

1.Sign up 
2.Sign in 
3.Manage account 
4.Show UI elements based on auth status 
5.Protect routes based on auth status 
6.Read session and user data 
7.Sign out 


We will use Clerk for our Authentication 
"https://clerk.com/"
it comes with full Authentication and User management in Next js 

---Example is found in Navigation component where imported components from Clerk

On the part where we 
...Protect routes based on auth status 

We implemented it using """middleware.ts""" created in the """app directory""" 
Where we protected routes of "mock-users"










