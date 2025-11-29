import {
  Home,
  BookOpen,
  Calculator,
  Heart,
  TrendingUp,
  Map,
  Bell,
  Calendar,
  MessageSquare,
} from 'lucide-react';
import Link from "next/link";
import { usePathname } from "next/navigation";


const menuItems = [
  { icon: Home, label: 'Strona główna', href: "/" },
  { icon: BookOpen, label: 'Baza wiedzy', href: "/dokumenty" },
  { icon: Calculator, label: 'Kalkulatory', href: "/calc" },
  { icon: Heart, label: 'Świadczenia socjalne', href: "/benefits" },
  { icon: TrendingUp, label: 'Awans zawodowy', href: "/career" },
  { icon: Map, label: 'Mapy instytucji', href: "/maps" },
  { icon: Bell, label: 'System powiadomień', href: "/notifications" },
  { icon: Calendar, label: 'Kalendarz', href: "/calendar" },
  { icon: MessageSquare, label: 'Centrum Komunikatów', href: "/communications-hub" },
];

export function Sidebar() {
    const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-[#F4F4F6] h-screen flex flex-col shadow-sm">
      {/* Logo */}
      <div className="p-6 border-b border-[#F4F4F6]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0C2D48] rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-[#0C2D48]">EduSystem</div>
            <div className="text-[#2E2E35] text-sm opacity-60">Portal MEiN</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link href={item.href} key={index}>
              <button
                className={`w-full flex items-center gap-3 px-6 py-3 transition-colors ${
                  isActive
                    ? 'bg-[#0C2D48] text-white border-l-4 border-[#0C2D48]'
                    : 'text-[#2E2E35] hover:bg-[#F4F4F6]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#F4F4F6]">
        <div className="text-sm text-[#2E2E35] opacity-60 text-center">
          v.0.0.1
        </div>
      </div>
    </aside>
  );
}
