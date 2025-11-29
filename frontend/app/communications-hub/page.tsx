import { FilterPanel } from "./components/FilterPanel";
import { UrgentPanel } from "./components/UrgentPanel";

export default function CommunicationsHubPage() {
    const urgentItems = [
        {
            id: 1,
            title: "Nowe wytyczne dotyczące finansowania szkół",
            date: "18.11.2025"
        },
        {
            id: 2,
            title: "Zmiany w programie nauczania od 01.12.2025",
            date: "17.11.2025"
        },
        {
            id: 3,
            title: "Termin składania sprawozdań został skrócony",
            date: "16.11.2025"
        }
    ];

    return (
        <div className="flex gap-6">
            <FilterPanel />
            <div className="flex-1">
                <p>Lista komunikatów...</p>
            </div>
            <div className="w-80">
                <UrgentPanel items={urgentItems} />
            </div>
        </div>
    );
}