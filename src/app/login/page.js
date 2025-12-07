'use client';
import { sign } from "crypto";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { signIn, useSession } from "next-auth/react";

export default function LoginPage() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const [userLoggedIn, setUserLoggedIn] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleFormSubmit(ev) {
        ev.preventDefault();
        await signIn('credentials', {email, password});
        setLoading(false)
    }

    return (
        <section className="mt-8">
            <h1 className="text-center text-4xl text-primary mb-4">
                Login
            </h1>
            <form className="block max-w-xs mx-auto" onSubmit={handleFormSubmit}>
                <input type="email" name="email" placeholder="email" disabled={loading}
                    value={email} onChange={ev => setEmail(ev.target.value)}/>
                <input type="password" name="password" placeholder="password"  disabled={loading}
                    value={password} onChange={ev => setPassword(ev.target.value)}/>
                <button type="submit" disabled={loading}>Login</button>
                <div className="text-center my-4 text-gray-500">
                                    or login with 
                </div>
                <button className="flex gap-4 justify-center">
                    <Image src="/google.png" alt="google" width={24} height={24}/>
                    Google
                </button>
            </form>
        </section>
    )
}