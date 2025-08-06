import { clerkMiddleware,createRouteMatcher } from '@clerk/nextjs/server';

// the createRouteMatcher is used to create routes that will be protected
const isProtectedRoute = createRouteMatcher(["/mock-users"])

// then we use clerkMiddleware function to receive the request and then see if it belongs in our known protected Routes 
export default clerkMiddleware(
  async (auth , req) =>{
   if(isProtectedRoute(req)) await auth.protect();
  }
);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};