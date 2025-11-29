import {
    Search,
    Bell,
    ChevronDown,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { usePathname } from "next/navigation";

const menuItems = [
  { label: 'Strona główna', href: "/" },
  { label: 'Baza wiedzy', href: "/dokumenty" },
  { label: 'Kalkulatory', href: "/calc" },
  { label: 'Świadczenia socjalne', href: "/benefits" },
  { label: 'Awans zawodowy', href: "/career" },
  { label: 'Mapy instytucji', href: "/maps" },
  { label: 'System powiadomień', href: "/notifications" },
  { label: 'Kalendarz', href: "/calendar" },
  { label: 'Centrum Komunikatów', href: "/communications-hub" },
];

export function Header() {
  const pathname = usePathname();

  // znajdź odpowiedni tytuł
  const currentItem =
    menuItems.find(item =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    ) || { label: "Panel" }; // fallback

  return (
    <header className="bg-white border-b border-[#F4F4F6] px-8 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0C2D48]">
            {currentItem.label}
          </h1>
          <p className="text-[#2E2E35] opacity-70">
            Oficjalne komunikaty MEiN, KO i JST
          </p>
        </div>

        {/* Actions Section */}
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#2E2E35] opacity-40" />
            <input
              type="text"
              placeholder="Szukaj komunikatów..."
              className="pl-10 pr-4 py-2 w-80 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors">
            <Bell className="w-6 h-6 text-[#2E2E35]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Avatar */}
          <div className="flex items-center gap-3 pl-4 border-l border-[#F4F4F6]">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="Admin Avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="absolute -bottom-1 -right-1 bg-[#0C2D48] text-white text-xs px-1.5 py-0.5 rounded">
                ADMIN
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <div className="text-[#2E2E35]">Jan Kowalski</div>
                <div className="text-[#2E2E35] text-sm opacity-60">Administrator</div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#2E2E35] opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
