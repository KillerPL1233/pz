'use client';

import { useEffect, useState } from 'react';

type UrgentMessage = {
    id: number;
    title: string;
    body: string;
    link: string;
    created_at: string;
    urgent: boolean;
};

const API_URL = 'http://127.0.0.1:8000/api/notifications/urgent-messages/';

export function UrgentNotifications() {
    const [messages, setMessages] = useState<UrgentMessage[]>([]);
    const [enabled, setEnabled] = useState(true);
    const [readIds, setReadIds] = useState<number[]>([]);

    // Wczytaj preferencje i przeczytane ID z localStorage
    useEffect(() => {
        const storedEnabled = localStorage.getItem('urgentNotificationsEnabled');
        const storedRead = localStorage.getItem('urgentNotificationsRead');
// eslint-disable-next-line react-hooks/set-state-in-effect
        if (storedEnabled === 'false') setEnabled(false);
        if (storedRead) setReadIds(JSON.parse(storedRead));
    }, []);

    // Zapisz przeczytane ID w localStorage
    useEffect(() => {
        localStorage.setItem('urgentNotificationsRead', JSON.stringify(readIds));
    }, [readIds]);

    // Pobieranie pilnych komunikatów
    useEffect(() => {
        if (!enabled) return;

        const fetchMessages = async () => {
            try {
                const res = await fetch(API_URL);
                if (res.ok) {
                    const data: UrgentMessage[] = await res.json();
                    const unread = data.filter((m) => !readIds.includes(m.id));
                    setMessages(unread);
                }
            } catch {
                // ignoruj błędy sieci
            }
        };

        fetchMessages();
        const interval = setInterval(fetchMessages, 15000);
        return () => clearInterval(interval);
    }, [enabled, readIds]);

    const toggleEnabled = () => {
        const newValue = !enabled;
        setEnabled(newValue);
        localStorage.setItem('urgentNotificationsEnabled', String(newValue));
    };

    const markAsRead = (id: number) => {
        setReadIds((prev) => [...prev, id]);
        setMessages((prev) => prev.filter((msg) => msg.id !== id));
    };

    if (!enabled) {
        return (
            <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-3 py-2 rounded w-80 text-sm">
                Powiadomienia pilne wyłączone.{' '}
                <button onClick={toggleEnabled} className="underline">
                    Włącz
                </button>
            </div>
        );
    }

    if (messages.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 w-80 space-y-2 z-50">
            {messages.map((msg) => (
                <div
                    key={msg.id}
                    className="bg-red-600 text-white p-3 rounded shadow text-sm"
                >
                    <div className="font-bold text-base">{msg.title}</div>
                    <div className="text-xs mb-1">{msg.body}</div>
                    {msg.link && (
                        <a href={msg.link} className="underline text-xs mr-2">
                            Zobacz więcej
                        </a>
                    )}
                    <button
                        onClick={() => markAsRead(msg.id)}
                        className="text-xs underline"
                    >
                        Oznacz jako przeczytane
                    </button>
                </div>
            ))}

            <button
                onClick={toggleEnabled}
                className="bg-black/70 text-white text-xs px-2 py-1 rounded w-full"
            >
                Wyłącz powiadomienia
            </button>
        </div>
    );
}