import { useState } from 'react';
import {
  Menu,
  Search,
  Bell,
  Filter,
  Plus,
  Calendar,
  ExternalLink,
  Pin,
  Share2,
  FileText,
  AlertCircle,
  X,
  ChevronDown,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MobileLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const communications = [
    {
      id: 1,
      title: 'Pilne: Zmiany w finansowaniu oświaty od stycznia 2026',
      source: 'MEiN',
      date: '18.11.2025',
      description:
        'Ministerstwo Edukacji i Nauki informuje o istotnych zmianach w zasadach finansowania jednostek oświatowych...',
      tags: ['Finanse', 'Regulacje prawne'],
      urgent: true,
    },
    {
      id: 2,
      title: 'Harmonogram szkoleń dla kadry pedagogicznej',
      source: 'KO',
      date: '17.11.2025',
      description: 'Kuratorium Oświaty przedstawia szczegółowy harmonogram obowiązkowych szkoleń...',
      tags: ['Szkolenia', 'Kadry'],
      urgent: false,
    },
    {
      id: 3,
      title: 'Nowe procedury bezpieczeństwa w placówkach',
      source: 'MEiN',
      date: '16.11.2025',
      description: 'W związku z aktualizacją przepisów BHP, wprowadzamy nowe standardy...',
      tags: ['Bezpieczeństwo', 'BHP'],
      urgent: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F6] pb-20 max-w-md mx-auto">
      {/* Mobile Header */}
      <header className="bg-white border-b border-[#F4F4F6] px-4 py-3 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-[#F4F4F6] rounded-lg"
          >
            <Menu className="w-6 h-6 text-[#2E2E35]" />
          </button>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-[#F4F4F6] rounded-lg">
              <Bell className="w-6 h-6 text-[#2E2E35]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="Avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        </div>
        <div>
          <h1 className="text-[#0C2D48]">Centrum Komunikatów</h1>
          <p className="text-[#2E2E35] text-sm opacity-70">MEiN, KO i JST</p>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-3 bg-white border-b border-[#F4F4F6]">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#2E2E35] opacity-40" />
          <input
            type="text"
            placeholder="Szukaj..."
            className="w-full pl-10 pr-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
          />
        </div>
      </div>

      {/* Filter & Add Buttons */}
      <div className="px-4 py-3 flex gap-2">
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#F4F4F6] rounded-lg"
        >
          <Filter className="w-5 h-5 text-[#2E2E35]" />
          <span className="text-[#2E2E35]">Filtry</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#0C2D48] text-white rounded-lg">
          <Plus className="w-5 h-5" />
          <span>Dodaj</span>
        </button>
      </div>

      {/* Filter Panel (Collapsible) */}
      {isFilterOpen && (
        <div className="mx-4 mb-4 bg-white rounded-lg border border-[#F4F4F6] shadow-sm">
          <div className="p-4 space-y-4">
            <div>
              <div className="text-[#2E2E35] mb-2">Źródła</div>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-[#2E2E35] text-sm">MEiN</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-[#2E2E35] text-sm">KO</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-[#2E2E35] text-sm">JST</span>
                </label>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-[#0C2D48] text-white rounded-lg">
                Zastosuj
              </button>
              <button className="px-4 py-2 border border-[#F4F4F6] rounded-lg text-[#2E2E35]">
                Wyczyść
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Communication Cards */}
      <div className="px-4 space-y-3">
        {communications.map((comm) => (
          <div
            key={comm.id}
            onClick={() => setIsDetailsOpen(true)}
            className={`bg-white rounded-lg border shadow-sm ${
              comm.urgent ? 'border-red-500 border-2' : 'border-[#F4F4F6]'
            }`}
          >
            {comm.urgent && (
              <div className="bg-red-500 text-white px-3 py-2 flex items-center gap-2 rounded-t-lg text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>PILNE</span>
              </div>
            )}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="px-2 py-1 bg-[#0C2D48] text-white rounded text-xs">
                  {comm.source}
                </span>
                <div className="flex items-center gap-1 text-[#2E2E35] opacity-60 text-xs">
                  <Calendar className="w-3 h-3" />
                  <span>{comm.date}</span>
                </div>
              </div>
              <h3 className="text-[#0C2D48] mb-2">{comm.title}</h3>
              <p className="text-[#2E2E35] text-sm opacity-70 mb-3 line-clamp-2">
                {comm.description}
              </p>
              <div className="flex flex-wrap gap-1 mb-3">
                {comm.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 bg-[#F4F4F6] text-[#2E2E35] rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F4F4F6]">
                <button className="p-2">
                  <ExternalLink className="w-4 h-4 text-[#2E2E35]" />
                </button>
                <button className="p-2">
                  <Pin className="w-4 h-4 text-[#2E2E35]" />
                </button>
                <button className="p-2">
                  <Share2 className="w-4 h-4 text-[#2E2E35]" />
                </button>
                <button className="p-2">
                  <FileText className="w-4 h-4 text-[#2E2E35]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="bg-white w-80 h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-[#F4F4F6]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0C2D48] rounded-lg flex items-center justify-center">
                    <Menu className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-[#0C2D48]">EduSystem</div>
                    <div className="text-[#2E2E35] text-sm opacity-60">Portal MEiN</div>
                  </div>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2">
                  <X className="w-6 h-6 text-[#2E2E35]" />
                </button>
              </div>
            </div>
            <nav className="py-2">
              {[
                'Strona główna',
                'Baza wiedzy',
                'Kalkulatory',
                'Świadczenia socjalne',
                'Awans zawodowy',
                'Mapy instytucji',
                'System powiadomień',
                'Kalendarz',
                'Centrum Komunikatów',
              ].map((item, index) => (
                <button
                  key={index}
                  className={`w-full text-left px-6 py-3 ${
                    item === 'Centrum Komunikatów'
                      ? 'bg-[#0C2D48] text-white'
                      : 'text-[#2E2E35] hover:bg-[#F4F4F6]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Details View (Full Screen) */}
      {isDetailsOpen && (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-[#F4F4F6] p-4 flex items-center gap-3 z-10">
            <button onClick={() => setIsDetailsOpen(false)} className="p-2">
              <X className="w-6 h-6 text-[#2E2E35]" />
            </button>
            <div className="flex-1">
              <div className="text-sm text-[#2E2E35] opacity-60">MEiN</div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-4 rounded text-sm">
              <div className="flex items-center gap-2 text-red-700 mb-1">
                <AlertCircle className="w-4 h-4" />
                <span>PILNE</span>
              </div>
            </div>

            <h2 className="text-[#0C2D48] mb-3">
              Pilne: Zmiany w finansowaniu oświaty od stycznia 2026
            </h2>

            <div className="flex items-center gap-2 text-sm text-[#2E2E35] opacity-60 mb-4">
              <Calendar className="w-4 h-4" />
              <span>18 listopada 2025</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded text-sm">
                Finanse
              </span>
              <span className="px-2 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded text-sm">
                Regulacje prawne
              </span>
            </div>

            <div className="flex gap-2 mb-6">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#0C2D48] text-white rounded-lg text-sm">
                <FileText className="w-4 h-4" />
                PDF
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-[#F4F4F6] rounded-lg text-sm">
                <Share2 className="w-4 h-4" />
                Udostępnij
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-[#F4F4F6] rounded-lg text-sm">
                <Pin className="w-4 h-4" />
                Przypnij
              </button>
            </div>

            <div className="prose prose-sm max-w-none">
              <h3 className="text-[#0C2D48] mb-2">Wprowadzenie</h3>
              <p className="text-[#2E2E35] mb-4">
                Ministerstwo Edukacji i Nauki informuje o istotnych zmianach w zasadach
                finansowania jednostek oświatowych, które wejdą w życie od 1 stycznia 2026
                roku. Zmiany te wynikają z ustawy z dnia 15 października 2025 r. o zmianie
                ustawy o systemie oświaty oraz niektórych innych ustaw.
              </p>

              <h3 className="text-[#0C2D48] mb-2">Główne zmiany</h3>
              <ul className="list-disc pl-5 mb-4 text-[#2E2E35] space-y-1 text-sm">
                <li>Zwiększenie subwencji oświatowej o 12%</li>
                <li>Nowy algorytm podziału środków</li>
                <li>Dodatkowe środki na cyfryzację (5%)</li>
                <li>Zmiany w rozliczaniu wydatków</li>
              </ul>

              <h3 className="text-[#0C2D48] mb-2">Załączniki</h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 border border-[#F4F4F6] rounded-lg"
                >
                  <div className="w-10 h-10 bg-red-500 text-white rounded flex items-center justify-center text-sm">
                    PDF
                  </div>
                  <div className="flex-1">
                    <div className="text-[#2E2E35] text-sm">Rozporządzenie MEiN</div>
                    <div className="text-[#2E2E35] text-xs opacity-60">2.4 MB</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
