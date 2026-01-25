import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import { signOutAction } from "./actions/auth";

export default async function Home() {
  
  const session = await auth.api.getSession({
    headers: await headers()
  })

  // See the session
  console.log("Here is SESSION", session);


  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-screen">
        <h1 className="text-4xl font-bold">Better Auth Tutorial</h1>
        <div className="flex gap-4 mt-8">
          <Button asChild size="lg">
            <Link href="/signup">Sign Up</Link>
          </Button>

          <Button asChild variant="outline" size="lg">
            <Link href="/signin">Sign In</Link>
          </Button>
        </div>

      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 h-screen">
      <h1 className="text-4xl text-center font-semibold">Welcome to</h1>
      <h1 className="text-4xl text-center font-bold">Better Auth Tutorial</h1>
      <div className="mt-8 text-center">
        <p className="text-lg mb-4">User Id: { session.user.id }</p>
        <p className="text-lg mb-4">User Name: { session.user.name }</p>
        <form action={ signOutAction }>
          <Button type="submit" size="lg">
            Log Out
          </Button>
        </form>
      </div>
    </div>
  )
}
