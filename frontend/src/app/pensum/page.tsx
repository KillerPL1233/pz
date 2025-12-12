"use client";

import { useState } from "react";

export default function PensumPage() {
  const [teacherId, setTeacherId] = useState("");
  const [mergedIds, setMergedIds] = useState("");
  const [result, setResult] = useState<any>(null);

  const API = "http://127.0.0.1:8000/api/pensum";

  async function calculatePensum() {
    let url = `${API}/calculate/${teacherId}/`;

    // jeśli podano merged_ids → dodajemy do URL
    if (mergedIds.trim() !== "") {
      const ids = mergedIds.split(",").map(id => id.trim());
      ids.forEach(id => {
        url += `?merged_ids=${id}`;
      });
    }

    const res = await fetch(url);
    const data = await res.json();
    setResult(data);
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Kalkulator Pensum</h1>

      <div style={{ marginTop: 20 }}>
        <label>ID nauczyciela:</label><br />
        <input
          type="number"
          value={teacherId}
          onChange={(e) => setTeacherId(e.target.value)}
          style={{ padding: 8, width: 200 }}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>ID klas łączonych (np: 1,2,3):</label><br />
        <input
          type="text"
          value={mergedIds}
          onChange={(e) => setMergedIds(e.target.value)}
          style={{ padding: 8, width: 200 }}
        />
      </div>

      <button
        onClick={calculatePensum}
        style={{ marginTop: 20, padding: "10px 20px" }}
      >
        Oblicz pensum
      </button>

      {result && (
        <div style={{ marginTop: 30, background: "#eee", padding: 20 }}>
          <h2>Wynik obliczeń</h2>
          {"error" in result ? (
            <p style={{ color: "red" }}>{result.error}</p>
          ) : (
            <>
              <p>Nauczyciel: <b>{result.teacher}</b></p>
              <p>Wymagane godziny: <b>{result.required_hours}</b></p>
              <p>Faktyczne godziny: <b>{result.actual_hours}</b></p>
              <p>Różnica: <b>{result.difference}</b></p>
              <p>Status: <b>{result.status}</b></p>

              <div style={{ marginTop: 20 }}>
                <a
                  href={`${API}/export/csv/${teacherId}/`}
                  target="_blank"
                >
                  <button style={{ padding: "10px 15px", marginRight: 10 }}>
                    Export CSV
                  </button>
                </a>

                <a
                  href={`${API}/export/pdf/${teacherId}/`}
                  target="_blank"
                >
                  <button style={{ padding: "10px 15px" }}>
                    Export PDF
                  </button>
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

