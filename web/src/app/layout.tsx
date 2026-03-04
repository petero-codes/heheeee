import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Sidebar } from "@/components/sidebar";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
    title: "DevBarcode | Developer-First Barcode Platform",
    description: "High-performance barcode generation and verification for engineers.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cn(
                "min-h-screen bg-background font-sans antialiased text-foreground selection:bg-accent/30 selection:text-accent-foreground",
                inter.variable,
                mono.variable
            )}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className="flex min-h-screen max-w-[100vw] overflow-hidden">
                        <Sidebar />
                        <main className="flex-1 h-screen overflow-y-auto bg-transparent px-8 py-10 md:px-12 lg:px-16 transition-all relative z-10">
                            <div className="mx-auto max-w-7xl h-full">
                                {children}
                            </div>
                        </main>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
