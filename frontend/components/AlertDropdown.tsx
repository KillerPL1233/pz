"use client";

import { useEffect, useState, useRef } from "react";
import { Bell, BellOff } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "./ui/alert";
import { cn } from "./ui/utils";

function getCookie(name: string) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(";").shift();
  return undefined;
}

export function AlertDropdown() {
    const [open, setOpen] = useState(false);
    const [alerts, setAlerts] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const clickTimerRef = useRef<any>(null);
    const [muted, setMuted] = useState(false);

    const markAsRead = async (id: number) => {
        try {
            await fetch(`http://127.0.0.1:8000/api/alerts/${id}/read/`, {
                method: "PATCH",
                credentials: "include",
            });

            // usuń alert lokalnie (UX natychmiastowy)
            setAlerts((prev) => prev.filter((a) => a.id !== id));
        } catch (e) {
            console.error("Błąd oznaczania alertu jako przeczytany", e);
        }
    };

    const loadAlerts = async () => {
        try {
            const res = await fetch("http://127.0.0.1:8000/api/alerts/", {
                credentials: "include",
            });
            const data = await res.json();
            if (Array.isArray(data)) {
                setAlerts(data);
            }
        } catch (e) {}
    };
const toggleGlobalMute = async () => {
  try {
    const csrftoken = getCookie("csrftoken");

    const res = await fetch("http://127.0.0.1:8000/api/alerts/toggle-mute/", {
      method: "POST",
      credentials: "include",
      headers: {
        "X-CSRFToken": csrftoken ?? "",
      },
    });

    if (!res.ok) {
      console.error("toggle-mute failed", res.status);
      return;
    }

    const data = await res.json();
    setMuted(!!data.notifications_muted);
    await loadAlerts();
  } catch (e) {}
};




    // const toggle = async () => {
    //     const nextOpen = !open;
    //     setOpen(nextOpen);
    //     if (nextOpen) {
    //         setLoading(true);
    //         await loadAlerts();
    //         setLoading(false);
    //     }
    // };
const onBellClick = async () => {
  if (clickTimerRef.current) {
    // drugi klik => mute/unmute
    clearTimeout(clickTimerRef.current);
    clickTimerRef.current = null;

    await toggleGlobalMute();
    setOpen(false);
    return;
  }

  // pierwszy klik => otwórz dropdown (jeśli nie będzie drugiego kliknięcia)
  clickTimerRef.current = setTimeout(async () => {
    clickTimerRef.current = null;

    const nextOpen = !open;
    setOpen(nextOpen);

    if (nextOpen) {
      setLoading(true);
      await loadAlerts();
      setLoading(false);
    }
  }, 250);
};

    useEffect(() => {
        loadAlerts();
        const interval = setInterval(loadAlerts, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative z-[9999]">
            <button
                onClick={onBellClick}
                className="relative p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
            >
               {muted ? (
                <BellOff className="w-6 h-6 text-[#2E2E35]" />
                ) : (
                <Bell className="w-6 h-6 text-[#2E2E35]" />
                )}
                {!muted && alerts.length > 0 && (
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

                    {loading && <div className="text-sm text-gray-500">Ładowanie…</div>}

                    {!loading && alerts.length === 0 && (
                        <div className="text-sm text-gray-500">Brak nowych powiadomień</div>
                    )}

                    <div className="space-y-3">
                        {alerts.map((alert) => (
                            <Alert
                                key={alert.id}
                                className="border border-[#F4F4F6] rounded-lg p-4 shadow-sm bg-white relative"
                            >
                                {/* PRZYCISK */}
                                <button
                                    onClick={() => markAsRead(alert.id)}
                                    className="absolute top-2 right-2 text-xs text-[#0C2D48] hover:underline"
                                >
                                    Przeczytane
                                </button>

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