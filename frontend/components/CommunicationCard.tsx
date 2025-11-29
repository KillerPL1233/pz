import { Calendar, ExternalLink, Pin, Share2, FileText, AlertCircle } from 'lucide-react';

interface CommunicationCardProps {
  id: number;
  title: string;
  source: 'MEiN' | 'KO' | 'JST';
  date: string;
  description: string;
  tags: string[];
  urgent?: boolean;
  pinned?: boolean;
  onClick?: () => void;
}

export function CommunicationCard({
  title,
  source,
  date,
  description,
  tags,
  urgent = false,
  pinned = false,
  onClick,
}: CommunicationCardProps) {
  const sourceColors = {
    MEiN: 'bg-[#0C2D48] text-white',
    KO: 'bg-[#2E2E35] text-white',
    JST: 'bg-[#F4F4F6] text-[#2E2E35]',
  };

  return (
    <div
      className={`bg-white rounded-lg border shadow-sm hover:shadow-md transition-all cursor-pointer ${
        urgent ? 'border-red-500 border-2' : 'border-[#F4F4F6]'
      }`}
      onClick={onClick}
    >
      {/* Urgent Banner */}
      {urgent && (
        <div className="bg-red-500 text-white px-4 py-2 flex items-center gap-2 rounded-t-lg">
          <AlertCircle className="w-4 h-4" />
          <span>PILNE</span>
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-3 py-1 rounded text-sm ${sourceColors[source]}`}>
                {source}
              </span>
              {pinned && (
                <div className="flex items-center gap-1 text-[#0C2D48]">
                  <Pin className="w-4 h-4" />
                  <span className="text-sm">Przypięte</span>
                </div>
              )}
            </div>
            <h3 className="text-[#0C2D48] mb-2">{title}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-[#2E2E35] opacity-70 mb-4 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-[#F4F4F6] text-[#2E2E35] rounded text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#F4F4F6]">
          <div className="flex items-center gap-2 text-[#2E2E35] opacity-60">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{date}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
              title="Otwórz"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <ExternalLink className="w-4 h-4 text-[#2E2E35]" />
            </button>
            <button
              className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
              title="Przypnij"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <Pin className="w-4 h-4 text-[#2E2E35]" />
            </button>
            <button
              className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
              title="Udostępnij"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <Share2 className="w-4 h-4 text-[#2E2E35]" />
            </button>
            <button
              className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
              title="Pobierz PDF"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <FileText className="w-4 h-4 text-[#2E2E35]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
