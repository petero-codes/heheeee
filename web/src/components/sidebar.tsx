"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Barcode,
    Scan,
    Layers,
    FileCode,
    Wrench,
    Settings,
    Activity,
    Menu,
    ChevronLeft,
    Command,
    Building2,
    Car,
    CreditCard,
    Plane,
    Home,
    Lightbulb,
    Type,
    UserCircle,
    Eye,
    Camera,
    Mail
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const generatorItems = [
    { label: "Bank Statement", href: "/generators/bank-statement", icon: Building2 },
    { label: "Driver's License", href: "/generators/drivers-license", icon: Car },
    { label: "ID Cards", href: "/generators/id-cards", icon: CreditCard },
    { label: "Passports", href: "/generators/passports", icon: Plane },
    { label: "Residence Permit", href: "/generators/residence-permit", icon: Home },
    { label: "Utility Bill", href: "/generators/utility-bill", icon: Lightbulb },
    { label: "MRZ Generator", href: "/generators/mrz", icon: Type },
    { label: "Identity Generator", href: "/generators/identity", icon: UserCircle },
    { label: "PDF417 Barcode", href: "/generator", icon: Barcode },
];

const simulatorItems = [
    { label: "Scan Simulator", href: "/simulators/scan", icon: Scan },
    { label: "KYC Simulator", href: "/simulators/kyc", icon: Eye },
    { label: "Photo Maker", href: "/simulators/photo-maker", icon: Camera },
    { label: "Email Inbox", href: "/simulators/email", icon: Mail },
    { label: "Metadata Cleaner", href: "/simulators/metadata", icon: FileCode },
];

const otherItems = [
    { label: "API Docs", href: "/docs", icon: FileCode },
    { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = React.useState(false);

    const NavGroup = ({ title, items }: { title: string, items: any[] }) => (
        <div className="space-y-1 mb-6">
            {!isCollapsed && <h4 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{title}</h4>}
            {items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href) && item.href !== "/";
                return (
                    <Link key={item.href} href={item.href}>
                        <div className={cn(
                            "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                            isActive
                                ? "bg-accent/10 text-accent dark:bg-accent/20 dark:text-accent-foreground shadow-sm relative overflow-hidden"
                                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        )}>
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-r-full" />
                            )}
                            <item.icon className={cn(
                                "h-4 w-4 shrink-0 transition-colors",
                                isActive ? "text-accent dark:text-accent-foreground" : "text-muted-foreground group-hover:text-foreground"
                            )} />
                            {!isCollapsed && <span>{item.label}</span>}
                        </div>
                    </Link>
                );
            })}
        </div>
    );

    return (
        <div className={cn(
            "relative h-screen border-r border-border/50 bg-sidebar/80 backdrop-blur-xl transition-all duration-300 z-50 shadow-glass",
            isCollapsed ? "w-[72px]" : "w-[260px]"
        )}>
            <div className="flex h-16 items-center px-6 border-b border-border/50">
                <div className="flex items-center gap-3 w-full">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary text-white shadow-lg shadow-accent/20 flex-shrink-0">
                        <Command className="h-4 w-4" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex flex-col">
                            <span className="text-sm font-bold tracking-tight text-foreground">Novo Identity</span>
                            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Premium Suite</span>
                        </div>
                    )}
                </div>
            </div>

            <ScrollArea className="h-[calc(100vh-64px)] py-6 px-3">
                <nav className="flex flex-col gap-2">
                    <NavGroup title="All Generators" items={generatorItems} />
                    <NavGroup title="Simulators & Tools" items={simulatorItems} />
                    <div className="my-4 border-t border-border/50" />
                    <NavGroup title="System" items={otherItems} />
                </nav>
            </ScrollArea>

            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3.5 top-20 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background shadow-md shadow-black/5 hover:scale-110 active:scale-95 transition-all text-muted-foreground hover:text-foreground z-50"
            >
                <ChevronLeft className={cn("h-4 w-4 transition-transform duration-300", isCollapsed && "rotate-180")} />
            </button>
        </div>
    );
}
