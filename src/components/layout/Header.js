'use client';
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
export default function Header() {
  const session = useSession();
  console.log(session);
  const status = session.status;
  const userData = session.data?.user;
  let username = userData?.name || userData?.email;
  if (username && username.includes(' ')) {
    username = username.split(' ')[0];
  }
    return (
        <header className="flex items-center justify-between">
        <Link className="text-primary font-semibold text-2xl" href="/">Doorstep Foods</Link>
        <nav className="flex items-center gap-8 text-gray-500 font-semibold ">
          <Link href={'/'}>Home</Link>
          <Link href={''}>Menu</Link>    
          <Link href={''}>About</Link>
          <Link href={''}>Contact</Link> 
        </nav>

        <nav className="flex items-center gap-4 text-gray-500 font-semibold">
          {status === 'authenticated' && session.data.user ? (
            <>
              
              <Link
                className="whitespace-nowrap"
                href={'/profile'}>
                Hello, {username}
              </Link>
              <button
                className="bg-primary text-white px-8 rounded-full py-2 "
                href={'/logout'}
                onClick={() => signOut()}
                >Logout
              </button>
            </>
            
        ) : (
          <>
            <Link  href={'/login'}>Login</Link>
            <Link className="bg-primary text-white px-8 rounded-full py-2 " href={'/register'}>Register</Link>
          </>
        )
        }
        </nav>
      </header>
    );
}

