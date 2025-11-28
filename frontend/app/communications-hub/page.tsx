import { FilterPanel } from "./components/FilterPanel";

export default function CommunicationsHubPage() {
    return (
        <div className="flex gap-6">
            <FilterPanel />
            <div className="flex-1">
                {/* Tu później będzie MessagesList */}
                <p>Lista komunikatów...</p>
            </div>
        </div>
    );
}