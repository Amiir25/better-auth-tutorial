import { Input } from "@/components/ui/input";
import { signUpAction } from "../actions/auth";

export default function SignUpPage() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 h-screen">
            <h1 className="text-2xl font-bold">Sign Up</h1>
            <form action={ signUpAction } className="max-w-120 flex flex-col gap-4">
                <Input type="text" name="name" placeholder="Name" required />
                <Input type="email" name="email" placeholder="Email" required />
                <Input type="password" name="password" placeholder="Password" required />
                <button type="submit">Sign Up</button>
            </form>
        </div>
    )
}