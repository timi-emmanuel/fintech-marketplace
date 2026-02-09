"use client";

import type { UserRole } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const roles: UserRole[] = ["CUSTOMER", "VENDOR"];

export default function RegisterPage() {
  return (
    <main className="mx-auto flex w-full max-w-md px-4 py-8 md:px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">Full name</label>
              <Input placeholder="Ada Nwosu" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <Input type="email" placeholder="ada@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Password</label>
              <Input type="password" placeholder="********" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Role</label>
              <select className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm">
                {roles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <Button className="w-full">Create account</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
