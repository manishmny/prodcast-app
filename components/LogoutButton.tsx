"use client";

import { signOut } from "next-auth/react";
import { Button } from "./ui/button";

export default function Logout() {
  return <Button asChild onClick={() => signOut({ callbackUrl: "/sign-in" })} className="text-16 w-full bg-orange-1 ">Logout</Button>;
}
