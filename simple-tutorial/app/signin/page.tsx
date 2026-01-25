import { Input } from "@/components/ui/input";
import { signInAction } from "../actions/auth";

export default function SignInPage() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 h-screen">
            <h1 className="text-2xl font-bold">Sign Up</h1>
            <form action={ signInAction } className="max-w-120 flex flex-col gap-4">
                <Input type="email" name="email" placeholder="Email" required />
                <Input type="password" name="password" placeholder="Password" required />
                <button type="submit">Sign In</button>
            </form>
        </div>
    )
}