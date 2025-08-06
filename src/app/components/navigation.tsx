"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { SignInButton,UserButton,SignedIn,SignedOut } from "@clerk/nextjs";
export default function Navigation(){

    const pathname = usePathname(); 

    return (
        <nav className="flex gap-10 items-center justify-center text-blue-500  ">
            <Link href="/" className={pathname === "/"?"text-white Font-bold":"hover:text-white hover:underline"}>Home</Link>
            <Link href="/about" className={pathname === "/about"?"text-white Font-bold":"hover:text-white hover:underline"}>About</Link>
            <Link href="/products/iPhone" className={pathname.startsWith("/products/iPhone") ?"text-white Font-bold":"hover:text-white hover:underline"}>Product iPhone</Link>
            <SignedOut>
                <SignInButton mode="modal"/>
            </SignedOut>

            <SignedIn>
                <UserButton/>
                </SignedIn>
        </nav>
    )
}