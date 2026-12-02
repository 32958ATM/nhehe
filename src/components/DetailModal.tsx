import { useEffect } from 'react';
import {
  ChefHat,
  Flame,
  Landmark,
  Lightbulb,
  MapPin,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import type { Destination, FoodItem } from '../data/hungYenData';
import { MediaVisual } from './HeritageIllustration';
import { Panorama3DCanvas } from './Panorama3DCanvas';

export type ModalTarget =
  | { type: 'place'; data: Destination }
  | { type: 'food'; data: FoodItem }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
}

export function DetailModal({ target, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const isPlace = target.type === 'place';
  const badgeText = isPlace ? target.data.regionName : target.data.tag;
  const titleText = target.data.name;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#fbf9f5] rounded-2xl max-w-4xl w-full overflow-hidden border border-stone-200 shadow-2xl my-auto animate-modal-reveal">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-emerald-900 text-white border-b border-emerald-800">
          <div className="min-w-0">
            <span className="text-xs font-medium uppercase tracking-widest text-amber-300 block">
              {badgeText}
            </span>
            <h3 id="modal-title" className="font-editorial text-xl sm:text-2xl font-bold truncate">
              {titleText}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto space-y-6">
          {isPlace ? (
            <>
              <Panorama3DCanvas
                theme={target.data.sceneTheme}
                placeName={target.data.name}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-stone-700">
                <div className="bg-white p-5 rounded-xl border border-stone-200 space-y-2">
                  <h4 className="font-semibold text-emerald-900 flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Giá trị Lịch sử & Kiến trúc</span>
                  </h4>
                  <p className="leading-relaxed">{target.data.history}</p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 space-y-2">
                  <h4 className="font-semibold text-amber-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Nét đẹp Văn hóa & Lễ hội</span>
                  </h4>
                  <p className="leading-relaxed">{target.data.culture}</p>
                </div>

                <div className="md:col-span-2 bg-stone-100/80 p-5 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-stone-900 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Mẹo du lịch & Trải nghiệm</span>
                    </h4>
                    <p className="text-stone-600 leading-relaxed">{target.data.travelTip}</p>
                  </div>
                  <div className="shrink-0 bg-white px-4 py-3 rounded-lg border border-stone-200 text-xs">
                    <span className="text-stone-500 block">Đặc sản gợi ý</span>
                    <span className="font-bold text-emerald-800">{target.data.mustTryFood}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="h-64 sm:h-72 rounded-xl overflow-hidden border border-stone-200">
                <MediaVisual
                  src={target.data.image}
                  artVariant={target.data.artVariant}
                  alt={target.data.name}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-stone-700">
                <div className="bg-white p-5 rounded-xl border border-stone-200 space-y-2">
                  <h4 className="font-semibold text-amber-900 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Hương vị đặc trưng</span>
                  </h4>
                  <p className="leading-relaxed">{target.data.taste}</p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 space-y-2">
                  <h4 className="font-semibold text-emerald-900 flex items-center gap-2">
                    <ChefHat className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Cách làm đơn giản tại nhà</span>
                  </h4>
                  <p className="leading-relaxed">{target.data.recipe}</p>
                </div>

                <div className="bg-stone-100/80 p-5 rounded-xl border border-stone-200 space-y-1.5">
                  <h4 className="font-semibold text-stone-900 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Cách thưởng thức chuẩn vị</span>
                  </h4>
                  <p className="text-stone-600 leading-relaxed">{target.data.howToEat}</p>
                </div>

                <div className="bg-stone-100/80 p-5 rounded-xl border border-stone-200 space-y-1.5">
                  <h4 className="font-semibold text-stone-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-700 shrink-0" />
                    <span>Địa chỉ thưởng thức tại Hưng Yên</span>
                  </h4>
                  <p className="text-stone-600 leading-relaxed">{target.data.location}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
