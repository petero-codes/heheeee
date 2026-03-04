"use client";

import * as React from "react";
import { MoveRight } from "lucide-react";

interface SideToggleProps {
    side: string;
    onChange: (side: string) => void;
    leftLabel: string;
    rightLabel: string;
    className?: string;
}

export function SideToggle({ side, onChange, leftLabel, rightLabel, className = "" }: SideToggleProps) {
    return (
        <div className={`inline-flex items-center gap-2 p-1 bg-sidebar/50 border border-border/50 rounded-xl shadow-glass ${className}`}>
            <button
                onClick={() => onChange(side === leftLabel ? rightLabel : leftLabel)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${side === leftLabel
                        ? "bg-accent text-accent-foreground shadow-glow"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
            >
                {leftLabel}
            </button>
            <div className="text-muted-foreground/30">
                <MoveRight className="h-3 w-3" />
            </div>
            <button
                onClick={() => onChange(side === rightLabel ? leftLabel : rightLabel)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${side === rightLabel
                        ? "bg-accent text-accent-foreground shadow-glow"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
            >
                {rightLabel}
            </button>
        </div>
    );
}
