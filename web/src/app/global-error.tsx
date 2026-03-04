"use client";

import { useEffect } from "react";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global Error:", error);
    }, [error]);

    return (
        <html>
            <body>
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2>Critical System Error</h2>
                    <p>A fatal exception occurred.</p>
                    <button onClick={() => reset()}>Recover</button>
                </div>
            </body>
        </html>
    );
}
