'use client';

import { useEffect, useState } from 'react';

type UrgentMessage = {
  id: number;
  title: string;
  body: string;
  link?: string;
  urgent: boolean;
};

<<<<<<< HEAD
const API_URL = 'http://127.0.0.1:8000/api/notifications/urgent-messages/';
=======
const TAGS = ['prawo', 'kadry', 'konkursy'];

// Przykładowe wiadomości statyczne
const MESSAGES: UrgentMessage[] = [
  { id: 1, title: 'Zebranie rady pedagogicznej', body: 'Spotkanie w sali 101 o 15:00', urgent: true },
  { id: 2, title: 'Konkurs matematyczny', body: 'Zapisy do konkursu do piątku', urgent: true },
  { id: 3, title: 'Zmiana planu lekcji', body: 'Lekcja chemii przesunięta na 10:00', urgent: true },
];
>>>>>>> origin/main

export function UrgentNotifications() {
  const [messages, setMessages] = useState<UrgentMessage[]>([]);
  const [enabled, setEnabled] = useState(true);
  const [readIds, setReadIds] = useState<number[]>([]);
  const [selectedTags, setSelectedTags] = useState<{ [key: number]: string }>({});
  const [filterTag, setFilterTag] = useState('');

  // Wczytaj stan z localStorage
  useEffect(() => {
    const storedEnabled = localStorage.getItem('urgentNotificationsEnabled');
    const storedRead = localStorage.getItem('urgentNotificationsRead');
    const storedTags = localStorage.getItem('urgentNotificationsTags');

    if (storedEnabled === 'false') setEnabled(false);
    if (storedRead) setReadIds(JSON.parse(storedRead));
    if (storedTags) setSelectedTags(JSON.parse(storedTags));

    setMessages(MESSAGES.filter(m => !storedRead || !JSON.parse(storedRead).includes(m.id)));
  }, []);

  // Zapisz stan w localStorage
  useEffect(() => {
    localStorage.setItem('urgentNotificationsRead', JSON.stringify(readIds));
  }, [readIds]);

  useEffect(() => {
    localStorage.setItem('urgentNotificationsTags', JSON.stringify(selectedTags));
  }, [selectedTags]);

  const toggleEnabled = () => {
    const newValue = !enabled;
    setEnabled(newValue);
    localStorage.setItem('urgentNotificationsEnabled', String(newValue));
  };

  const markAsRead = (id: number) => {
    setReadIds(prev => [...prev, id]);
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const handleTagChange = (id: number, tag: string) => {
    setSelectedTags(prev => ({ ...prev, [id]: tag }));
  };

  // Filtrowanie komunikatów po tagu
  const filteredMessages = filterTag
    ? messages.filter(msg => selectedTags[msg.id] === filterTag)
    : messages;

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

  if (filteredMessages.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 space-y-2 z-50">
      {/* Filtr po tagu */}
      <div className="bg-gray-100 p-2 rounded text-sm">
        <label className="mr-2">Filtruj po tagu:</label>
        <select
          value={filterTag}
          onChange={e => setFilterTag(e.target.value)}
          className="text-sm rounded px-1 py-0.5"
        >
          <option value="">Wszystkie</option>
          {TAGS.map(tag => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {filteredMessages.map(msg => (
        <div key={msg.id} className="bg-red-600 text-white p-3 rounded shadow text-sm">
          <div className="font-bold text-base">{msg.title}</div>
          <div className="text-xs mb-1">{msg.body}</div>
          {msg.link && (
            <a href={msg.link} className="underline text-xs mr-2">
              Zobacz więcej
            </a>
          )}

          {/* Dropdown z tagami */}
          <div className="mt-2">
            <label className="text-xs mr-1">Tag:</label>
            <select
              value={selectedTags[msg.id] || ''}
              onChange={e => handleTagChange(msg.id, e.target.value)}
              className="text-xs rounded px-1 py-0.5 text-black"
            >
              <option value="">-- wybierz --</option>
              {TAGS.map(tag => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>

          {/* Wyświetlanie wybranego tagu */}
          {selectedTags[msg.id] && (
            <div className="text-xs mt-1">
              Tag: <span className="font-semibold">{selectedTags[msg.id]}</span>
            </div>
          )}

          <button
            onClick={() => markAsRead(msg.id)}
            className="text-xs underline mt-1"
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
