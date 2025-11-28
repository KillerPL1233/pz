'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDocs() {
      try {
        const res = await fetch('http://localhost:8000/api/documents/all/');
        const data = await res.json();
        setDocuments(data);
      } catch (err) {
        console.error('Error fetching documents:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDocs();
  }, []);

  if (loading) return <p className="p-4 text-lg">Ładowanie dokumentów...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Lista dokumentów</h1>

      <ul className="space-y-4">
        {documents.map((doc: any) => (
          <li key={doc.slug} className="p-4 border rounded-xl hover:bg-gray-50 transition">
            <Link href={`/dokumenty/${doc.slug}`} className="text-xl font-semibold hover:underline">
              {doc.title}
            </Link>
            <p className="text-sm text-gray-600 mt-1">
              Obowiązuje od: {new Date(doc.created_at).toLocaleDateString('pl-PL')}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}