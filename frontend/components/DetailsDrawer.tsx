import { X, ChevronRight, Download, Share2, Pin, ExternalLink, Calendar } from 'lucide-react';

interface DetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DetailsDrawer({ isOpen, onClose }: DetailsDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[800px] bg-white shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#F4F4F6] p-6 flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm text-[#2E2E35] opacity-60 mb-2">
              <span>MEiN</span>
              <ChevronRight className="w-4 h-4" />
              <span>Finanse</span>
              <ChevronRight className="w-4 h-4" />
              <span>Regulacje prawne</span>
            </div>
            <h2 className="text-[#0C2D48]">
              Pilne: Zmiany w finansowaniu oświaty od stycznia 2026
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-[#2E2E35]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Metadata */}
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-[#F4F4F6]">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#2E2E35] opacity-60" />
              <div>
                <div className="text-[#2E2E35] text-sm opacity-60">Data publikacji</div>
                <div className="text-[#2E2E35]">18 listopada 2025</div>
              </div>
            </div>
            <div>
              <div className="text-[#2E2E35] text-sm opacity-60">Źródło</div>
              <div className="flex items-center gap-2">
                <span className="text-[#2E2E35]">Ministerstwo Edukacji i Nauki</span>
                <ExternalLink className="w-4 h-4 text-[#0C2D48]" />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded">Finanse</span>
            <span className="px-3 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded">
              Regulacje prawne
            </span>
            <span className="px-3 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded">Budżet</span>
            <span className="px-3 py-1 bg-red-500 text-white rounded">PILNE</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-8">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors">
              <Download className="w-4 h-4" />
              <span>Pobierz PDF</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors text-[#2E2E35]">
              <Share2 className="w-4 h-4" />
              <span>Udostępnij</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors text-[#2E2E35]">
              <Pin className="w-4 h-4" />
              <span>Przypnij</span>
            </button>
          </div>

          {/* Main Content */}
          <div className="prose max-w-none">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
              <div className="text-[#0C2D48] mb-2">⚠️ Komunikat pilny</div>
              <p className="text-[#2E2E35]">
                Ten komunikat wymaga natychmiastowej uwagi i podjęcia odpowiednich działań przez
                wszystkie placówki oświatowe. Termin wdrożenia: do 31 grudnia 2025.
              </p>
            </div>

            <h3 className="text-[#0C2D48] mb-3">Wprowadzenie</h3>
            <p className="text-[#2E2E35] mb-4">
              Ministerstwo Edukacji i Nauki informuje o istotnych zmianach w zasadach
              finansowania jednostek oświatowych, które wejdą w życie od 1 stycznia 2026 roku.
              Zmiany te wynikają z ustawy z dnia 15 października 2025 r. o zmianie ustawy o
              systemie oświaty oraz niektórych innych ustaw.
            </p>

            <h3 className="text-[#0C2D48] mb-3">Główne zmiany</h3>
            <ul className="list-disc pl-6 mb-4 text-[#2E2E35] space-y-2">
              <li>
                Zwiększenie subwencji oświatowej o 12% w porównaniu do roku 2025
              </li>
              <li>
                Nowy algorytm podziału środków uwzględniający specyfikę placówek wiejskich i
                miejskich
              </li>
              <li>
                Dodatkowe środki na cyfryzację w wysokości 5% subwencji dla każdej placówki
              </li>
              <li>
                Zmiany w zasadach rozliczania wydatków inwestycyjnych
              </li>
              <li>
                Uproszczenie procedur składania wniosków o dotacje celowe
              </li>
            </ul>

            <h3 className="text-[#0C2D48] mb-3">Wymagane działania</h3>
            <p className="text-[#2E2E35] mb-4">
              Wszystkie jednostki oświatowe zobowiązane są do:
            </p>
            <ol className="list-decimal pl-6 mb-4 text-[#2E2E35] space-y-2">
              <li>
                Zapoznania się z pełną treścią rozporządzenia (dostępne w załączniku PDF)
              </li>
              <li>
                Przygotowania zaktualizowanego planu finansowego na 2026 rok zgodnie z nowymi
                wytycznymi
              </li>
              <li>
                Złożenia oświadczenia o zapoznaniu się z nowymi zasadami do 15 grudnia 2025
              </li>
              <li>
                Udziału w obowiązkowym szkoleniu online organizowanym przez MEiN w dniach 1-5
                grudnia 2025
              </li>
            </ol>

            <h3 className="text-[#0C2D48] mb-3">Terminy</h3>
            <div className="bg-[#F4F4F6] p-4 rounded-lg mb-4">
              <ul className="space-y-2 text-[#2E2E35]">
                <li><strong>30.11.2025</strong> - Publikacja szczegółowych wytycznych wykonawczych</li>
                <li><strong>1-5.12.2025</strong> - Szkolenia online dla dyrektorów i księgowych</li>
                <li><strong>15.12.2025</strong> - Termin złożenia oświadczeń</li>
                <li><strong>20.12.2025</strong> - Termin składania pytań i wątpliwości</li>
                <li><strong>01.01.2026</strong> - Wejście w życie nowych zasad</li>
              </ul>
            </div>

            <h3 className="text-[#0C2D48] mb-3">Załączniki</h3>
            <div className="space-y-2">
              <a
                href="#"
                className="flex items-center gap-3 p-3 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors"
              >
                <div className="w-10 h-10 bg-red-500 text-white rounded flex items-center justify-center">
                  PDF
                </div>
                <div className="flex-1">
                  <div className="text-[#2E2E35]">Rozporządzenie MEiN z dnia 15.10.2025</div>
                  <div className="text-[#2E2E35] text-sm opacity-60">2.4 MB</div>
                </div>
                <Download className="w-5 h-5 text-[#0C2D48]" />
              </a>
              <a
                href="#"
                className="flex items-center gap-3 p-3 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors"
              >
                <div className="w-10 h-10 bg-blue-500 text-white rounded flex items-center justify-center">
                  PDF
                </div>
                <div className="flex-1">
                  <div className="text-[#2E2E35]">Instrukcja wdrożenia zmian</div>
                  <div className="text-[#2E2E35] text-sm opacity-60">1.8 MB</div>
                </div>
                <Download className="w-5 h-5 text-[#0C2D48]" />
              </a>
            </div>

            <h3 className="text-[#0C2D48] mb-3 mt-6">Kontakt</h3>
            <p className="text-[#2E2E35] mb-4">
              W przypadku pytań prosimy o kontakt z Biurem Finansów MEiN:
            </p>
            <div className="bg-[#F4F4F6] p-4 rounded-lg">
              <p className="text-[#2E2E35]">
                <strong>Email:</strong> finanse@mein.gov.pl<br />
                <strong>Telefon:</strong> +48 22 123 45 67<br />
                <strong>Godziny pracy:</strong> Pn-Pt 8:00-16:00
              </p>
            </div>
          </div>

          {/* Related Communications */}
          <div className="mt-8 pt-8 border-t border-[#F4F4F6]">
            <h3 className="text-[#0C2D48] mb-4">Powiązane komunikaty</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="block p-4 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-[#2E2E35] mb-2">
                      Harmonogram wypłat subwencji oświatowej 2026
                    </div>
                    <div className="text-[#2E2E35] text-sm opacity-60">MEiN • 10.11.2025</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#2E2E35] opacity-60" />
                </div>
              </a>
              <a
                href="#"
                className="block p-4 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-[#2E2E35] mb-2">
                      Wytyczne dotyczące planowania budżetu na rok 2026
                    </div>
                    <div className="text-[#2E2E35] text-sm opacity-60">MEiN • 05.11.2025</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#2E2E35] opacity-60" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
