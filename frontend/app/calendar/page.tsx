"use client";

import { useEffect, useMemo, useState } from "react";

type EventCategory = "egzaminy" | "place" | "awanse";

type CalendarEvent = {
  id: number;
  title: string;
  description: string;
  start: string; // ISO string z backendu
  end: string;
  category: EventCategory;
  source: "szkolne" | "ministerialne";
};

type ViewMode = "month" | "week";

const CATEGORY_COLORS: Record<EventCategory, string> = {
  egzaminy: "#ef4444", // czerwony
  place: "#22c55e",    // zielony
  awanse: "#3b82f6",   // niebieski
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function CalendarPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [categoryFilter, setCategoryFilter] =
    useState<"all" | EventCategory>("all");
  const [selectedEvent, setSelectedEvent] =
    useState<CalendarEvent | null>(null);
  const [error, setError] = useState<string | null>(null);

  // pomocnicze funkcje
  const startOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay(); // 0–6 (nd–sb)
    const diff = (day === 0 ? -6 : 1 - day); // tydzień od poniedziałku
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const startOfMonthGrid = (date: Date) => {
    const first = new Date(date.getFullYear(), date.getMonth(), 1);
    return startOfWeek(first);
  };

  const addDays = (date: Date, n: number) => {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  };

  const toISODate = (d: Date) =>
    d.toISOString().split("T")[0];

  // zakres dat do pobrania eventów
  const { rangeStart, rangeEnd } = useMemo(() => {
    if (viewMode === "week") {
      const start = startOfWeek(currentDate);
      const end = addDays(start, 6);
      return { rangeStart: start, rangeEnd: end };
    } else {
      const gridStart = startOfMonthGrid(currentDate);
      const gridEnd = addDays(gridStart, 41); // 6 tyg. * 7 dni -1
      return { rangeStart: gridStart, rangeEnd: gridEnd };
    }
  }, [currentDate, viewMode]);

  // pobieranie danych z API
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      try {
        const from = toISODate(rangeStart);
        const to = toISODate(rangeEnd);

        // zakładam endpoint w Django typu:
        // GET /api/events?from=YYYY-MM-DD&to=YYYY-MM-DD
        const res = await fetch(
          `${API_BASE}/api/events?from=${from}&to=${to}`
        );
        if (!res.ok) {
          throw new Error("Błąd podczas pobierania wydarzeń");
        }
        const data = await res.json();
        setEvents(data);
      } catch (e: any) {
        setError(e.message || "Nie udało się pobrać wydarzeń.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [rangeStart, rangeEnd]);

  // filtrowanie po kategorii
  const visibleEvents = useMemo(() => {
    if (categoryFilter === "all") return events;
    return events.filter(
      (ev) => ev.category === categoryFilter
    );
  }, [events, categoryFilter]);

  // eventy w konkretnym dniu
  const eventsForDate = (date: Date) => {
    const iso = toISODate(date);
    return visibleEvents.filter((ev) =>
      ev.start.startsWith(iso)
    );
  };

  const goPrev = () => {
    const d = new Date(currentDate);
    if (viewMode === "month") {
      d.setMonth(d.getMonth() - 1);
    } else {
      d.setDate(d.getDate() - 7);
    }
    setCurrentDate(d);
  };

  const goNext = () => {
    const d = new Date(currentDate);
    if (viewMode === "month") {
      d.setMonth(d.getMonth() + 1);
    } else {
      d.setDate(d.getDate() + 7);
    }
    setCurrentDate(d);
  };

  const goToday = () => setCurrentDate(new Date());

  // generowanie komórek kalendarza
  const monthCells = useMemo(() => {
    const cells: Date[] = [];
    const start = startOfMonthGrid(currentDate);
    for (let i = 0; i < 42; i++) {
      cells.push(addDays(start, i));
    }
    return cells;
  }, [currentDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(currentDate);
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      days.push(addDays(start, i));
    }
    return days;
  }, [currentDate]);

  const isSameMonth = (d: Date, ref: Date) =>
    d.getMonth() === ref.getMonth() &&
    d.getFullYear() === ref.getFullYear();

  const isToday = (d: Date) => {
    const t = new Date();
    return (
      d.getDate() === t.getDate() &&
      d.getMonth() === t.getMonth() &&
      d.getFullYear() === t.getFullYear()
    );
  };

  return (
    <div style={{ padding: "1.5rem", maxWidth: 1200, margin: "0 auto" }}>
      <h1 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
        Kalendarz wydarzeń
      </h1>

      {/* sterowanie widokiem */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={goPrev}>◀</button>
          <button onClick={goToday}>Dziś</button>
          <button onClick={goNext}>▶</button>
        </div>

        <div style={{ fontWeight: 600 }}>
          {currentDate.toLocaleString("pl-PL", {
            month: "long",
            year: "numeric",
          })}
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => setViewMode("month")}
            style={{
              padding: "0.3rem 0.7rem",
              border:
                viewMode === "month" ? "2px solid black" : "1px solid #ccc",
              borderRadius: 6,
            }}
          >
            Miesiąc
          </button>
          <button
            onClick={() => setViewMode("week")}
            style={{
              padding: "0.3rem 0.7rem",
              border:
                viewMode === "week" ? "2px solid black" : "1px solid #ccc",
              borderRadius: 6,
            }}
          >
            Tydzień
          </button>
        </div>
      </div>

      {/* filtr kategorii */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <label>
          Filtr kategorii:{" "}
          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as any)
            }
          >
            <option value="all">Wszystkie</option>
            <option value="egzaminy">Egzaminy</option>
            <option value="place">Płace</option>
            <option value="awanse">Awans</option>
          </select>
        </label>

        <div style={{ display: "flex", gap: "0.75rem", fontSize: "0.85rem" }}>
          <LegendDot color={CATEGORY_COLORS.egzaminy} label="Egzaminy" />
          <LegendDot color={CATEGORY_COLORS.place} label="Płace" />
          <LegendDot color={CATEGORY_COLORS.awanse} label="Awans" />
        </div>
      </div>

      {loading && <p>Ładowanie wydarzeń...</p>}
      {error && (
        <p style={{ color: "red", marginBottom: "0.5rem" }}>{error}</p>
      )}

      {/* WIDOK KALENDARZA */}
      {viewMode === "month" ? (
        <MonthView
          cells={monthCells}
          referenceDate={currentDate}
          eventsForDate={eventsForDate}
          onEventClick={setSelectedEvent}
          isSameMonth={isSameMonth}
          isToday={isToday}
        />
      ) : (
        <WeekView
          days={weekDays}
          eventsForDate={eventsForDate}
          onEventClick={setSelectedEvent}
          isToday={isToday}
        />
      )}

      {/* Szczegóły wydarzenia (AC: "Po kliknięciu otwiera się szczegół") */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}

// komponent legendy
function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "999px",
          backgroundColor: color,
        }}
      />
      {label}
    </span>
  );
}

// widok miesięczny
function MonthView({
  cells,
  referenceDate,
  eventsForDate,
  onEventClick,
  isSameMonth,
  isToday,
}: {
  cells: Date[];
  referenceDate: Date;
  eventsForDate: (d: Date) => CalendarEvent[];
  onEventClick: (ev: CalendarEvent) => void;
  isSameMonth: (d: Date, ref: Date) => boolean;
  isToday: (d: Date) => boolean;
}) {
  const dayNames = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          textAlign: "center",
          marginBottom: 4,
          fontWeight: 600,
        }}
      >
        {dayNames.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 1,
          border: "1px solid #ddd",
        }}
      >
        {cells.map((date) => {
          const events = eventsForDate(date);
          const faded = !isSameMonth(date, referenceDate);

          return (
            <div
              key={date.toISOString()}
              style={{
                minHeight: 90,
                padding: 4,
                borderRight: "1px solid #eee",
                borderBottom: "1px solid #eee",
                backgroundColor: faded ? "#f9fafb" : "white",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: isToday(date) ? 700 : 500,
                  color: isToday(date) ? "#2563eb" : "#111827",
                }}
              >
                {date.getDate()}
              </div>

              <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                {events.map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => onEventClick(ev)}
                    style={{
                      textAlign: "left",
                      borderRadius: 4,
                      border: "none",
                      padding: "2px 4px",
                      fontSize: 11,
                      cursor: "pointer",
                      backgroundColor: CATEGORY_COLORS[ev.category],
                      color: "white",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                    }}
                    title={ev.title}
                  >
                    {ev.title}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// widok tygodniowy
function WeekView({
  days,
  eventsForDate,
  onEventClick,
  isToday,
}: {
  days: Date[];
  eventsForDate: (d: Date) => CalendarEvent[];
  onEventClick: (ev: CalendarEvent) => void;
  isToday: (d: Date) => boolean;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 4,
      }}
    >
      {days.map((day) => {
        const events = eventsForDate(day);
        return (
          <div
            key={day.toISOString()}
            style={{
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: 6,
              minHeight: 120,
              backgroundColor: "white",
            }}
          >
            <div
              style={{
                fontSize: 13,
                marginBottom: 4,
                fontWeight: isToday(day) ? 700 : 500,
                color: isToday(day) ? "#2563eb" : "#111827",
              }}
            >
              {day.toLocaleDateString("pl-PL", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {events.map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => onEventClick(ev)}
                  style={{
                    textAlign: "left",
                    borderRadius: 4,
                    border: "none",
                    padding: "2px 4px",
                    fontSize: 12,
                    cursor: "pointer",
                    backgroundColor: CATEGORY_COLORS[ev.category],
                    color: "white",
                  }}
                >
                  <div>{ev.title}</div>
                  <div style={{ fontSize: 10, opacity: 0.9 }}>
                    {new Date(ev.start).toLocaleTimeString("pl-PL", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    –{" "}
                    {new Date(ev.end).toLocaleTimeString("pl-PL", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </button>
              ))}
              {events.length === 0 && (
                <span style={{ fontSize: 11, color: "#6b7280" }}>
                  Brak wydarzeń
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// modal z szczegółami wydarzenia
function EventModal({
  event,
  onClose,
}: {
  event: CalendarEvent;
  onClose: () => void;
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "white",
          padding: "1rem",
          borderRadius: 8,
          maxWidth: 400,
          width: "100%",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>
          {event.title}
        </h2>
        <p style={{ fontSize: 13, color: "#4b5563", marginBottom: "0.5rem" }}>
          {event.description}
        </p>
        <p style={{ fontSize: 13, marginBottom: "0.25rem" }}>
          <strong>Data:</strong>{" "}
          {new Date(event.start).toLocaleString("pl-PL", {
            dateStyle: "medium",
            timeStyle: "short",
          })}{" "}
          –{" "}
          {new Date(event.end).toLocaleString("pl-PL", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </p>
        <p style={{ fontSize: 13, marginBottom: "0.25rem" }}>
          <strong>Kategoria:</strong> {event.category}
        </p>
        <p style={{ fontSize: 13, marginBottom: "0.75rem" }}>
          <strong>Źródło:</strong> {event.source}
        </p>
        <button onClick={onClose}>Zamknij</button>
      </div>
    </div>
  );
}
