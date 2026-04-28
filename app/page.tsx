"use client"

import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import LoginPage from "@/components/login-page"

export default function Page() {
  const { currentUser } = useLaptopMgr();
  const router = useRouter();

  useEffect(() => {
    if (currentUser) {
      router.push("/dashboard");
    }
  }, [currentUser, router]);

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground animate-pulse">Redirecting...</p>
    </div>
  )
}
