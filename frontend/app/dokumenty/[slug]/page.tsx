import DocumentDetail from "./DocumentDetail";

export default async function Page({ params }: any) {
  const { slug } = await params;

  const res = await fetch(`http://localhost:8000/api/documents/${slug}/`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return <p>Nie znaleziono dokumentu.</p>;
  }

  const document = await res.json();

  return <DocumentDetail document={document} />;
}
