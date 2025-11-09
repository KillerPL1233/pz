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

const API_URL = 'http://127.0.0.1:8000/api/urgent-messages/';

export function UrgentNotifications() {
    const [messages, setMessages] = useState<UrgentMessage[]>([]);
    const [enabled, setEnabled] = useState(true);

    // wczytaj preferencję użytkownika z localStorage
    useEffect(() => {
        const stored = localStorage.getItem('urgentNotificationsEnabled');
        if (stored === 'false') setEnabled(false);
    }, []);

    // pobieranie pilnych komunikatów
    useEffect(() => {
        if (!enabled) return;

        const fetchMessages = async () => {
            try {
                const res = await fetch(API_URL);
                if (res.ok) {
                    const data = await res.json();
                    setMessages(data);
                }
            } catch {
                // ignoruj błędy sieci
            }
        };

        fetchMessages();
        const interval = setInterval(fetchMessages, 15000);
        return () => clearInterval(interval);
    }, [enabled]);

    const toggle = () => {
        const newValue = !enabled;
        setEnabled(newValue);
        localStorage.setItem('urgentNotificationsEnabled', String(newValue));
    };

    if (!enabled) {
        return (
            <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-3 py-2 rounded">
                Powiadomienia pilne wyłączone.{' '}
                <button onClick={toggle} className="underline">Włącz</button>
            </div>
        );
    }

    if (messages.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 max-w-md space-y-2 z-50">
            {messages.map((msg) => (
                <div
                    key={msg.id}
                    className="bg-red-600 text-white p-3 rounded shadow"
                >
                    <div className="font-bold text-sm">{msg.title}</div>
                    <div className="text-xs mb-1">{msg.body}</div>
                    {msg.link && (
                        <a href={msg.link} className="underline text-xs">
                            Zobacz więcej
                        </a>
                    )}
                </div>
            ))}
            <button
                onClick={toggle}
                className="bg-black/70 text-white text-xs px-2 py-1 rounded"
            >
                Wyłącz powiadomienia
            </button>
        </div>
    );
}