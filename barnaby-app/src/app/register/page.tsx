'use client';
import { signUp } from "@/src/lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const handleSignUp = async (e:React.SubmitEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            await signUp(email, password);
            router.push("/");
        } catch {
            setError("Invalid Email or Password");
        } finally {
            setIsLoading(false);
        }
    } 

    return (
        <div className="w-sm bg-slate-700 p-6 rounded">
            <h2 className="text-xl font-bold mb-2">Register</h2>
            {error ? <p className="mb-3 text-sm text-red-300">{error}</p> : null}
            <form onSubmit={handleSignUp} id="register" name="register">
                <label htmlFor="email">
                    Email
                </label>
                <input 
                    id="email" 
                    name="email" 
                    className="border text-slate-900 bg-white rounded w-full p-1 mb-3" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                
                <label htmlFor="password">
                    Password
                </label>
                <input 
                    id="password" 
                    name="password" 
                    className="border text-slate-900 bg-white rounded w-full p-1 mb-5" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex justify-end">
                    <button className="bg-green-600 hover:bg-green-700 rounded p-2 pl-6 pr-6 cursor-pointer" disabled={isLoading} type="submit">{isLoading ? ('Loading...') : ('Submit')}</button>
                </div>
            </form>
        </div>
    )
}