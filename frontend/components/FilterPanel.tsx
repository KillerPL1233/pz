import { Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function FilterPanel() {
  const [expandedSections, setExpandedSections] = useState({
    sources: true,
    region: true,
    schoolType: true,
    tags: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <aside className="w-72 bg-white rounded-lg shadow-sm border border-[#F4F4F6] h-fit sticky top-4">
      {/* Header */}
      <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
        <Filter className="w-5 h-5 text-[#0C2D48]" />
        <span className="text-[#0C2D48]">Filtry</span>
      </div>

      {/* Źródła */}
      <div className="border-b border-[#F4F4F6]">
        <button
          onClick={() => toggleSection('sources')}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
        >
          <span className="text-[#2E2E35]">Źródła</span>
          {expandedSections.sources ? (
            <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
          )}
        </button>
        {expandedSections.sources && (
          <div className="px-4 pb-4 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
                defaultChecked
              />
              <span className="text-[#2E2E35]">MEiN</span>
              <span className="ml-auto text-[#2E2E35] text-sm opacity-60">(24)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
                defaultChecked
              />
              <span className="text-[#2E2E35]">Kuratorium Oświaty</span>
              <span className="ml-auto text-[#2E2E35] text-sm opacity-60">(18)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
                defaultChecked
              />
              <span className="text-[#2E2E35]">JST</span>
              <span className="ml-auto text-[#2E2E35] text-sm opacity-60">(12)</span>
            </label>
          </div>
        )}
      </div>

      {/* Region */}
      <div className="border-b border-[#F4F4F6]">
        <button
          onClick={() => toggleSection('region')}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
        >
          <span className="text-[#2E2E35]">Region</span>
          {expandedSections.region ? (
            <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
          )}
        </button>
        {expandedSections.region && (
          <div className="px-4 pb-4 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Mazowieckie</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Śląskie</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Małopolskie</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Wielkopolskie</span>
            </label>
          </div>
        )}
      </div>

      {/* Typ szkoły */}
      <div className="border-b border-[#F4F4F6]">
        <button
          onClick={() => toggleSection('schoolType')}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
        >
          <span className="text-[#2E2E35]">Typ szkoły</span>
          {expandedSections.schoolType ? (
            <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
          )}
        </button>
        {expandedSections.schoolType && (
          <div className="px-4 pb-4 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Szkoła podstawowa</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Liceum ogólnokształcące</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Technikum</span>
            </label>
          </div>
        )}
      </div>

      {/* Tagi */}
      <div>
        <button
          onClick={() => toggleSection('tags')}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
        >
          <span className="text-[#2E2E35]">Tagi</span>
          {expandedSections.tags ? (
            <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
          )}
        </button>
        {expandedSections.tags && (
          <div className="px-4 pb-4 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Finanse</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Kadry</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Programy nauczania</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48] focus:ring-[#0C2D48]"
              />
              <span className="text-[#2E2E35]">Rekrutacja</span>
            </label>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-[#F4F4F6] flex gap-2">
        <button className="flex-1 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors">
          Zastosuj
        </button>
        <button className="px-4 py-2 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors text-[#2E2E35]">
          Wyczyść
        </button>
      </div>
    </aside>
  );
}
