'use client';

export default function DocumentDetail({ document }: any) {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{document.title}</h1>

      <p className="text-sm text-gray-600 mb-4">
        Obowiązuje od:{' '}
        {new Date(document.created_at).toLocaleDateString('pl-PL')}
      </p>

      {document.file && (
        <a
          href={document.file}
          target="_blank"
          className="inline-block mb-4 text-blue-600 underline"
        >
          Pobierz plik
        </a>
      )}

      <div className="prose max-w-none">
        {document.content || 'Brak treści dokumentu.'}
      </div>
    </div>
  );
}
