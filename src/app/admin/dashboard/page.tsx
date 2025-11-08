"use client";

import { DashboardTable } from "@/components/dashboard-table";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <h1 className="font-headline text-2xl font-bold">
              Dashboard - Leaderboard
            </h1>
          </div>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <h2 className="text-3xl font-bold mb-2">Top 10 Puntuaciones</h2>
            <p className="text-muted-foreground">
              Mejores resultados del quiz ordenados por puntuación y tiempo
            </p>
          </div>

          <DashboardTable showDeleteButton={true} />
        </div>
      </main>
    </div>
  );
}
