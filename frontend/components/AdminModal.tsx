import { X, Upload, Plus, X as XIcon } from 'lucide-react';
import { useState } from 'react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const [tags, setTags] = useState<string[]>(['Finanse', 'Kadry']);
  const [newTag, setNewTag] = useState('');

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-lg shadow-2xl w-[900px] max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-[#F4F4F6] flex items-center justify-between">
            <h2 className="text-[#0C2D48]">Dodaj komunikat</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#F4F4F6] rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-[#2E2E35]" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            <form className="space-y-6">
              {/* Tytuł */}
              <div>
                <label className="block text-[#2E2E35] mb-2">
                  Tytuł komunikatu <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Wpisz tytuł komunikatu..."
                  className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
                />
              </div>

              {/* Źródło i Region */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#2E2E35] mb-2">
                    Źródło <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent">
                    <option value="">Wybierz źródło</option>
                    <option value="mein">MEiN</option>
                    <option value="ko">Kuratorium Oświaty</option>
                    <option value="jst">JST</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#2E2E35] mb-2">Region</label>
                  <select className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent">
                    <option value="">Wszystkie regiony</option>
                    <option value="mazowieckie">Mazowieckie</option>
                    <option value="slaskie">Śląskie</option>
                    <option value="malopolskie">Małopolskie</option>
                    <option value="wielkopolskie">Wielkopolskie</option>
                  </select>
                </div>
              </div>

              {/* Typ szkoły */}
              <div>
                <label className="block text-[#2E2E35] mb-2">Typ szkoły</label>
                <select className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent">
                  <option value="">Wszystkie typy</option>
                  <option value="podstawowa">Szkoła podstawowa</option>
                  <option value="liceum">Liceum ogólnokształcące</option>
                  <option value="technikum">Technikum</option>
                  <option value="branzowa">Szkoła branżowa</option>
                </select>
              </div>

              {/* Pilność */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-[#F4F4F6] text-red-500 focus:ring-red-500"
                  />
                  <span className="text-[#2E2E35]">Oznacz jako pilne</span>
                </label>
              </div>

              {/* Tagi */}
              <div>
                <label className="block text-[#2E2E35] mb-2">Tagi</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 bg-[#0C2D48] text-white rounded"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:bg-white hover:bg-opacity-20 rounded"
                      >
                        <XIcon className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Dodaj tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    className="flex-1 px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-4 py-2 bg-[#F4F4F6] text-[#2E2E35] rounded-lg hover:bg-[#e8e8ea] transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Treść */}
              <div>
                <label className="block text-[#2E2E35] mb-2">
                  Treść komunikatu <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={8}
                  placeholder="Wpisz treść komunikatu..."
                  className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent resize-none"
                />
                <div className="flex items-center gap-4 mt-2">
                  <button
                    type="button"
                    className="text-[#0C2D48] text-sm hover:underline"
                  >
                    Formatowanie
                  </button>
                  <button
                    type="button"
                    className="text-[#0C2D48] text-sm hover:underline"
                  >
                    Wstaw link
                  </button>
                  <button
                    type="button"
                    className="text-[#0C2D48] text-sm hover:underline"
                  >
                    Lista punktowana
                  </button>
                </div>
              </div>

              {/* Upload PDF */}
              <div>
                <label className="block text-[#2E2E35] mb-2">Załącznik PDF</label>
                <div className="border-2 border-dashed border-[#F4F4F6] rounded-lg p-8 text-center hover:border-[#0C2D48] transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-[#2E2E35] opacity-40 mx-auto mb-3" />
                  <p className="text-[#2E2E35] mb-1">
                    Przeciągnij plik PDF tutaj lub kliknij, aby wybrać
                  </p>
                  <p className="text-[#2E2E35] text-sm opacity-60">
                    Maksymalny rozmiar pliku: 10 MB
                  </p>
                </div>
              </div>

              {/* Link do źródła */}
              <div>
                <label className="block text-[#2E2E35] mb-2">Link do źródła</label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
                />
              </div>

              {/* Data publikacji */}
              <div>
                <label className="block text-[#2E2E35] mb-2">
                  Data publikacji <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  defaultValue="2025-11-18"
                  className="w-full px-4 py-2 border border-[#F4F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
                />
              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-[#F4F4F6] flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors text-[#2E2E35]"
            >
              Anuluj
            </button>
            <button className="px-6 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors">
              Zapisz komunikat
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
