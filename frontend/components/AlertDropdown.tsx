"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "./ui/alert";
import { cn } from "./ui/utils";

export function AlertDropdown() {
    const [open, setOpen] = useState(false);
    const [alerts, setAlerts] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const toggle = async () => {
        const nextOpen = !open;
        setOpen(nextOpen);

        if (!nextOpen) {
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("http://127.0.0.1:8000/api/alerts/", {
                credentials: "include",
            });

            const text = await res.text();
            console.log("Alerts response status:", res.status);
            console.log("Alerts response raw:", text);

            let data: any = [];
            try {
                data = JSON.parse(text);
            } catch (e) {
                data = [];
            }

            if (Array.isArray(data)) {
                setAlerts(data);
            } else {
                setAlerts([]);
            }
        } catch (e) {
            console.error("Error loading alerts", e);
            setAlerts([]);
        }
        setLoading(false);
    };

    return (
        <div className="relative z-[9999]">
            <button
                onClick={toggle}
                className="relative p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
            >
                <Bell className="w-6 h-6 text-[#2E2E35]" />

                {alerts.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
            </button>

            {open && (
                <div
                    className={cn(
                        "absolute right-0 mt-2 w-96 max-h-[450px] overflow-y-auto z-[9999]",
                        "bg-white shadow-lg rounded-xl border border-[#F4F4F6] p-4",
                        "animate-in fade-in-0 zoom-in-95"
                    )}
                >
                    <h3 className="text-[#0C2D48] font-semibold mb-3">
                        Nowe powiadomienia
                    </h3>

                    {loading && (
                        <div className="text-sm text-gray-500">Ładowanie…</div>
                    )}

                    {!loading && alerts.length === 0 && (
                        <div className="text-sm text-gray-500">
                            Brak nowych powiadomień
                        </div>
                    )}

                    <div className="space-y-3">
                        {alerts.map((alert) => (
                            <Alert
                                key={alert.id}
                                className="border border-[#F4F4F6] rounded-lg p-4 shadow-sm bg-white"
                            >
                                <AlertTitle>{alert.title}</AlertTitle>
                                <AlertDescription>{alert.message}</AlertDescription>
                                <p className="text-xs text-gray-400 mt-1 whitespace-nowrap">
                                    {new Date(alert.created_at).toLocaleString()}
                                </p>
                            </Alert>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}