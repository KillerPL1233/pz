import { CommunicationCard } from './CommunicationCard';
import { Plus } from 'lucide-react';

interface CommunicationListProps {
  onCardClick: (id: number) => void;
  onAddClick: () => void;
}

const communications = [
  {
    id: 1,
    title: 'Pilne: Zmiany w finansowaniu oświaty od stycznia 2026',
    source: 'MEiN' as const,
    date: '18.11.2025',
    description:
      'Ministerstwo Edukacji i Nauki informuje o istotnych zmianach w zasadach finansowania jednostek oświatowych, które wejdą w życie od 1 stycznia 2026 roku. Wszystkie placówki zobowiązane są do zapoznania się z nowymi wytycznymi.',
    tags: ['Finanse', 'Regulacje prawne', 'Budżet'],
    urgent: true,
  },
  {
    id: 2,
    title: 'Harmonogram szkoleń dla kadry pedagogicznej - IV kwartał 2025',
    source: 'KO' as const,
    date: '17.11.2025',
    description:
      'Kuratorium Oświaty przedstawia szczegółowy harmonogram obowiązkowych szkoleń dla kadry pedagogicznej w IV kwartale 2025 roku. Rejestracja dostępna do 30 listopada.',
    tags: ['Szkolenia', 'Kadry', 'Rozwój zawodowy'],
    pinned: true,
  },
  {
    id: 3,
    title: 'Nowe procedury bezpieczeństwa w placówkach oświatowych',
    source: 'MEiN' as const,
    date: '16.11.2025',
    description:
      'W związku z aktualizacją przepisów BHP, wprowadzamy nowe standardy bezpieczeństwa obowiązujące we wszystkich placówkach oświatowych. Szczegółowe wytyczne w załączniku.',
    tags: ['Bezpieczeństwo', 'BHP', 'Procedury'],
  },
  {
    id: 4,
    title: 'Program wsparcia cyfryzacji szkół - nabór wniosków',
    source: 'JST' as const,
    date: '15.11.2025',
    description:
      'Jednostki Samorządu Terytorialnego ogłaszają nabór wniosków w ramach programu wsparcia cyfryzacji placówek oświatowych. Dofinansowanie do 100 tys. zł na szkołę.',
    tags: ['Cyfryzacja', 'Dotacje', 'Infrastruktura'],
  },
  {
    id: 5,
    title: 'Pilne: Procedura zgłaszania nieobecności uczniów podczas epidemii',
    source: 'KO' as const,
    date: '14.11.2025',
    description:
      'W związku ze wzrostem zachorowań sezonowych, wprowadzamy uproszczoną procedurę zgłaszania nieobecności uczniów. Obowiązuje od 15 listopada 2025.',
    tags: ['Epidemiologia', 'Frekwencja', 'Procedury'],
    urgent: true,
  },
  {
    id: 6,
    title: 'Zmiany w podstawie programowej - konsultacje społeczne',
    source: 'MEiN' as const,
    date: '13.11.2025',
    description:
      'Ministerstwo zaprasza do udziału w konsultacjach społecznych dotyczących zmian w podstawie programowej dla klas IV-VI szkoły podstawowej. Termin zgłoszeń: 30.12.2025.',
    tags: ['Podstawa programowa', 'Konsultacje', 'Program nauczania'],
  },
  {
    id: 7,
    title: 'Informacja o terminach egzaminów zewnętrznych 2026',
    source: 'MEiN' as const,
    date: '12.11.2025',
    description:
      'Publikujemy harmonogram egzaminów zewnętrznych na rok szkolny 2025/2026. Egzamin ósmoklasisty: 19-21 maja, egzamin maturalny: 4-23 maja 2026.',
    tags: ['Egzaminy', 'Terminy', 'Matura'],
    pinned: true,
  },
  {
    id: 8,
    title: 'Wsparcie psychologiczne dla uczniów - nowy program',
    source: 'JST' as const,
    date: '11.11.2025',
    description:
      'Samorządy lokalneintroducing rozszerzony program wsparcia psychologicznego dla uczniów. W ramach projektu dostępne będą konsultacje z psychologami i terapeutami.',
    tags: ['Psychologia', 'Wsparcie', 'Zdrowie'],
  },
];

export function CommunicationList({ onCardClick, onAddClick }: CommunicationListProps) {
  return (
    <div className="flex-1 space-y-4">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[#0C2D48] mb-1">Wszystkie komunikaty</h2>
          <p className="text-[#2E2E35] opacity-60">
            Znaleziono {communications.length} komunikatów
          </p>
        </div>
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Dodaj komunikat</span>
        </button>
      </div>

      {/* Communication Cards */}
      <div className="space-y-4">
        {communications.map((comm) => (
          <CommunicationCard
            key={comm.id}
            {...comm}
            onClick={() => onCardClick(comm.id)}
          />
        ))}
      </div>
    </div>
  );
}
