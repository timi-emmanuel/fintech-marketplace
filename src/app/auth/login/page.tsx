"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md px-4 py-8 md:px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <Input type="email" placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Password</label>
              <Input type="password" placeholder="********" />
            </div>
            <Button className="w-full">Sign in</Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            No account? <Link href="/auth/register" className="text-primary">Register</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
