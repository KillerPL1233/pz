"use client";

import { useState } from "react";
import OdnList from "../../components/OdnList";

type TabKey = "odn" | "kuratoria";

export default function MapsPage() {
    const [activeTab, setActiveTab] = useState<TabKey>("odn");

    return (
        <main className="max-w-5xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Mapy instytucji</h1>

            <p className="mb-4 text-sm text-gray-700">
                W tym module znajdziesz oficjalne instytucje wspierające nauczycieli
                (ODN, kuratoria). Wybierz zakładkę poniżej.
            </p>

            {/* Zakładki */}
            <div className="flex gap-4 border-b mb-4">
                <button
                    onClick={() => setActiveTab("odn")}
                    className={`pb-2 text-sm ${
                        activeTab === "odn"
                            ? "border-b-2 border-black font-semibold"
                            : "text-gray-500"
                    }`}
                >
                    ODN
                </button>

                <button
                    onClick={() => setActiveTab("kuratoria")}
                    className={`pb-2 text-sm ${
                        activeTab === "kuratoria"
                            ? "border-b-2 border-black font-semibold"
                            : "text-gray-500"
                    }`}
                >
                    Kuratoria
                </button>
            </div>

            {/* Zawartość zakładek */}
            {activeTab === "odn" && (
                <section>
                    <OdnList />
                </section>
            )}

            {activeTab === "kuratoria" && (
                <section>
                    <p className="text-sm text-gray-600">
                        Zakładka „Kuratoria” będzie zrobiona w osobnym story.
                    </p>
                </section>
            )}
        </main>
    );
}
