import { Menu, User } from 'lucide-react'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import "@/app/globals.css";

type Props = {}   

const LandingPageNavbar = (props: Props) => {
    return (
        <div className="w-full border-b border-gray-900 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center text-2xl font-bold gap-x-3 ">
                <Menu />
                <Link href="/" className="flex items-center gap-x-2 no-underline">
                        <Image 
                            src="/opailogo.png" 
                            alt="Opai logo" 
                            width={32} 
                            height={32} 
                        />
                    <span className=" text-gray-100 no-underline">
                        Opai
                    </span>
                </Link>
            </div>

            
            <nav className="flex items-center gap-x-10 text-sm font-medium  ">
                <Link href="/" className="bg-[#7320DD] text-lg text-gray-100 no-underline px-5 py-2 font-semibold rounded-full hover:bg-#7320DD" >Home</Link>
                <Link href="/about" className=" text-lg text-gray-100 no-underline px-5">Pricing</Link>
                <Link href="/contact" className="text-lg text-gray-100 no-underline px-5">Contact</Link>
            </nav>


            <Link href="/auth/sign-in" className="flex items-center">
                <button className="text-base flex gap-x-2 ">
                    <User fill="#000"/>
                    Login
                </button>
            </Link>

        </div>
    );
};

export default LandingPageNavbar;