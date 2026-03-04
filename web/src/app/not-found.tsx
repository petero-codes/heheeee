"use client";

import Link from "next/link";
import { AlertCircle, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[60vh] space-y-8 animate-in fade-in duration-500">
            <div className="relative">
                <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />
                <div className="w-24 h-24 rounded-3xl bg-card border border-border/50 flex items-center justify-center text-accent relative z-10 shadow-glass">
                    <AlertCircle className="h-10 w-10" />
                </div>
            </div>

            <div className="text-center space-y-3 max-w-lg">
                <h2 className="text-4xl font-bold tracking-tight text-foreground">Module Offline</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    The requested tool or generator module is missing, currently under maintenance, or requires a premium API connection.
                </p>
            </div>

            <div className="flex gap-4">
                <Link href="/">
                    <Button variant="outline" className="shadow-sm">
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Go Back
                    </Button>
                </Link>
                <Link href="/generators/drivers-license">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow">
                        View Active PSDs
                    </Button>
                </Link>
            </div>
        </div>
    );
}
