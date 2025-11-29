import { AlertCircle, Pin, Rss, Calendar, ExternalLink } from 'lucide-react';

export function RightPanel() {
  return (
    <aside className="w-80 space-y-4 sticky top-4">
      {/* Pilne */}
      <div className="bg-white rounded-lg shadow-sm border border-[#F4F4F6]">
        <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-[#0C2D48]">Pilne</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Nowe wytyczne dotyczące finansowania szkół
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">18.11.2025</div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Zmiany w programie nauczania od 01.12.2025
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">17.11.2025</div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Termin składania sprawozdań został skrócony
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">16.11.2025</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Przypięte */}
      <div className="bg-white rounded-lg shadow-sm border border-[#F4F4F6]">
        <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
          <Pin className="w-5 h-5 text-[#0C2D48]" />
          <span className="text-[#0C2D48]">Przypięte</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <Pin className="w-4 h-4 text-[#0C2D48] mt-1" />
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Harmonogram roku szkolnego 2025/2026
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">MEiN • 01.09.2025</div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <Pin className="w-4 h-4 text-[#0C2D48] mt-1" />
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Procedury bezpieczeństwa w placówkach
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">KO • 15.08.2025</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aktualizacje RSS */}
      <div className="bg-white rounded-lg shadow-sm border border-[#F4F4F6]">
        <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
          <Rss className="w-5 h-5 text-[#0C2D48]" />
          <span className="text-[#0C2D48]">Aktualizacje RSS</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <Rss className="w-4 h-4 text-[#2E2E35] opacity-60 mt-1" />
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  MEiN: Nowe konkursy dla nauczycieli
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="text-[#2E2E35] opacity-60">2 godz. temu</div>
                  <ExternalLink className="w-3 h-3 text-[#0C2D48]" />
                </div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <Rss className="w-4 h-4 text-[#2E2E35] opacity-60 mt-1" />
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  KO Mazowieckie: Szkolenia dla dyrektorów
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="text-[#2E2E35] opacity-60">5 godz. temu</div>
                  <ExternalLink className="w-3 h-3 text-[#0C2D48]" />
                </div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-2 mb-2">
              <Rss className="w-4 h-4 text-[#2E2E35] opacity-60 mt-1" />
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  JST: Wsparcie cyfryzacji placówek
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="text-[#2E2E35] opacity-60">1 dzień temu</div>
                  <ExternalLink className="w-3 h-3 text-[#0C2D48]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Najbliższe terminy */}
      <div className="bg-white rounded-lg shadow-sm border border-[#F4F4F6]">
        <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#0C2D48]" />
          <span className="text-[#0C2D48]">Najbliższe terminy</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-3">
              <div className="bg-[#0C2D48] text-white px-2 py-1 rounded text-center min-w-[48px]">
                <div className="text-xs">LIS</div>
                <div>20</div>
              </div>
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Termin składania wniosków o dotacje
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">MEiN</div>
              </div>
            </div>
          </div>
          <div className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0">
            <div className="flex items-start gap-3">
              <div className="bg-[#0C2D48] text-white px-2 py-1 rounded text-center min-w-[48px]">
                <div className="text-xs">LIS</div>
                <div>25</div>
              </div>
              <div className="flex-1">
                <div className="text-[#2E2E35] text-sm mb-1">
                  Raport z działalności szkoły
                </div>
                <div className="text-[#2E2E35] text-xs opacity-60">KO</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
