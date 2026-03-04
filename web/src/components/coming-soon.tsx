"use client";

import { AlertCircle } from "lucide-react";

export function ComingSoon({ title, description }: { title: string, description?: string }) {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[50vh] space-y-6 animate-in fade-in duration-500">
            <div className="w-20 h-20 rounded-2xl bg-sidebar/50 border border-border/50 flex items-center justify-center text-muted-foreground shadow-glass">
                <AlertCircle className="h-8 w-8 text-accent" />
            </div>
            <div className="text-center space-y-2 max-w-sm">
                <h2 className="text-2xl font-bold text-foreground">{title}</h2>
                <p className="text-sm text-muted-foreground">
                    {description || "This component is currently in the development pipeline. The neural templates and validation engines are being prepared."}
                </p>
                <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    Status: Preparing Module
                </div>
            </div>
        </div>
    );
}
