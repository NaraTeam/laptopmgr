"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LaptopIcon, ArrowRight } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const { login } = useLaptopMgr();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate slight delay
    setTimeout(() => {
      const success = login(username, password);
      if (!success) {
        toast.error("Username atau password salah!");
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm border-none shadow-2xl bg-card/50 backdrop-blur-xl">
        <CardHeader className="text-center">
          <div className="mx-auto flex aspect-square size-12 items-center justify-center rounded-xl bg-emerald-500 text-black mb-4">
            <LaptopIcon className="size-8" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Laptop<span className="text-emerald-500">Mgr</span></CardTitle>
          <CardDescription>Sistem Manajemen Penjualan Laptop</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Username</Label>
              <Input 
                id="username" 
                placeholder="admin" 
                required 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background/50"
              />
            </div>
            <div className="pt-2">
              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11" disabled={isLoading}>
                {isLoading ? "Masuk..." : "Masuk"} <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </form>
        <CardFooter className="flex flex-col gap-2 pt-0">
          <div className="h-px w-full bg-border" />
          <div className="w-full text-[10px] font-mono text-muted-foreground space-y-1 mt-2 uppercase tracking-tight">
            <p>Default Akun:</p>
            <p className="text-foreground">admin / admin123</p>
            <p className="text-foreground">karyawan1 / kar123</p>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
