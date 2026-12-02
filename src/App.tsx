import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  ChefHat,
  Compass,
  Eye,
  Gamepad2,
  MapPin,
  Menu,
  Trophy,
  Utensils,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  DESTINATIONS_DATA,
  FOODS_DATA,
  HERO_IMAGE,
  REGION_FILTERS,
  type RegionKey,
} from './data/hungYenData';
import { MediaVisual } from './components/HeritageIllustration';
import { DetailModal, type ModalTarget } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';

export default function App() {
  const [activeRegion, setActiveRegion] = useState<RegionKey>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);

  const filteredDestinations = useMemo(() => {
    if (activeRegion === 'all') return DESTINATIONS_DATA;
    return DESTINATIONS_DATA.filter((item) => item.region === activeRegion);
  }, [activeRegion]);

  const handleQuickNavigate = (region: RegionKey) => {
    setActiveRegion(region);
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-stone-900">
      {/* 1. THANH ĐIỀU HƯỚNG (3-ZONE TOP BAR) */}
      <header className="sticky top-0 z-40 bg-[#fbf9f5]/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#"
            className="font-editorial text-xl font-extrabold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Compass className="w-5 h-5 text-amber-600 shrink-0" />
            <span>HƯNG YÊN</span>
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700"
          >
            <button
              type="button"
              onClick={() => handleQuickNavigate('all')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Điểm đến
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('pho-hien')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Phố Hiến
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('van-giang')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Văn Giang
            </button>
            <a
              href="#am-thuc"
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ẩm thực
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quiz-section"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Gamepad2 className="w-4 h-4 text-amber-300" />
              <span>Thử tài Thổ địa</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-200/70 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fbf9f5] border-t border-stone-200 px-4 py-3 space-y-1 shadow-md">
            <button
              type="button"
              onClick={() => handleQuickNavigate('all')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              Tất cả điểm đến
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('pho-hien')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              TP. Hưng Yên (Phố Hiến)
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('van-giang')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              Văn Giang (Làng hoa & Đô thị xanh)
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('khoai-chau')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              Khoái Châu (Đền Chử Đồng Tử)
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavigate('tien-lu')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              Tiên Lữ (Đầm Sen & Chùa cổ)
            </button>
            <a
              href="#am-thuc"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-emerald-50"
            >
              Góc Ẩm thực đặc sắc
            </a>
            <a
              href="#quiz-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 mt-2 rounded-lg text-sm font-semibold text-center text-white bg-emerald-800"
            >
              Trò chơi đố vui Thổ địa
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. PHẦN GIỚI THIỆU (HERO SECTION) */}
        <section className="relative overflow-hidden bg-stone-900 text-white">
          <img
            src={HERO_IMAGE}
            alt="Toàn cảnh di sản Phố Hiến, Hưng Yên"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-emerald-950/88 via-stone-950/75 to-amber-950/75"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber-300 mb-5">
              Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-balance max-w-4xl mx-auto mb-6">
              Khám Phá Di Sản Văn Hóa & Tinh Hoa Ẩm Thực{' '}
              <span className="text-amber-300">Hưng Yên</span>
            </h1>
            <p className="text-base sm:text-lg text-stone-100/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              Hành trình ngược dòng thời gian về thương cảng Phố Hiến sầm uất,
              thưởng thức vị ngọt thanh nhãn lồng tiến vua và trải nghiệm không
              gian tham quan 3D sống động.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#kham-pha"
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Bắt đầu hành trình</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#quiz-section"
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>Thử tài Thổ địa</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. KHU VỰC KHÁM PHÁ (BẢN ĐỒ DI SẢN & ĐIỂM ĐẾN) */}
        <section
          id="kham-pha"
          className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-800 block mb-2">
              Bản đồ di sản & Điểm đến
            </span>
            <h2 className="font-editorial text-3xl md:text-4xl font-bold text-stone-900 text-balance mb-4">
              Hành Trình Qua Các Vùng Đất Hưng Yên
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Chọn từng địa phương bên dưới để lọc danh lam thắng cảnh, tìm hiểu
              đặc sản địa phương và trải nghiệm góc nhìn 3D tương tác.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo khu vực Hưng Yên"
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {REGION_FILTERS.map((tab) => {
              const isActive = activeRegion === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveRegion(tab.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-600 hover:text-emerald-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredDestinations.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-stone-100">
                    <MediaVisual
                      src={item.image}
                      artVariant={item.artVariant}
                      alt={item.name}
                      className="transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                      <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.regionName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-amber-800">
                        <Box className="w-3.5 h-3.5" />
                        Góc nhìn 3D 360°
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl font-bold text-stone-900 leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-stone-600 text-sm leading-relaxed">
                      {item.highlight}
                    </p>

                    <div className="pt-3 border-t border-stone-100 flex items-start gap-2 text-xs text-stone-700">
                      <UtensilsCrossed className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-stone-900">
                          Nhất định phải thử:{' '}
                        </span>
                        <span>{item.mustTryFood}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setModalTarget({ type: 'place', data: item })}
                    className="w-full py-2.5 px-4 rounded-lg bg-emerald-50 hover:bg-emerald-800 text-emerald-900 hover:text-white border border-emerald-200 hover:border-emerald-800 font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Xem chi tiết & Tham quan 3D</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. GÓC ẨM THỰC ĐẶC SẮC */}
        <section
          id="am-thuc"
          className="py-16 md:py-24 bg-[#f4efe4] border-y border-stone-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-amber-800 font-semibold text-xs uppercase tracking-widest">
                  <Utensils className="w-4 h-4" />
                  Tinh hoa ẩm thực Phố Hiến
                </span>
                <h2 className="font-editorial text-3xl md:text-4xl font-bold text-stone-900 mt-2">
                  Đặc Sản Nhất Định Phải Thử
                </h2>
              </div>
              <p className="text-stone-600 max-w-md text-sm sm:text-base leading-relaxed">
                Bấm vào từng món ăn để khám phá hương vị, cách chế biến dân dã và
                địa chỉ thưởng thức chuẩn vị bản địa nhất.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FOODS_DATA.map((food) => (
                <article
                  key={food.id}
                  className="bg-white rounded-2xl overflow-hidden border border-stone-200 transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-stone-100">
                      <MediaVisual
                        src={food.image}
                        artVariant={food.artVariant}
                        alt={food.name}
                      />
                    </div>
                    <div className="p-5 space-y-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 block">
                        {food.tag}
                      </span>
                      <h3 className="font-editorial text-lg font-bold text-stone-900 leading-snug">
                        {food.name}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed">
                        {food.shortDesc}
                      </p>
                      <div className="pt-2 border-t border-stone-100 text-xs text-emerald-800 font-medium flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{food.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => setModalTarget({ type: 'food', data: food })}
                      className="w-full py-2.5 px-3 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-500 text-amber-950 font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <ChefHat className="w-4 h-4" />
                      <span>Cách làm & Thưởng thức</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MINI-GAME "THỬ TÀI THỔ ĐỊA" */}
        <QuizSection />
      </main>

      {/* 6. CHÂN TRANG (FOOTER) */}
      <footer className="bg-stone-900 text-stone-300 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-stone-800">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Compass className="w-5 h-5 text-amber-400" />
                <span className="font-editorial font-bold text-lg text-white">
                  HƯNG YÊN TRỰC TUYẾN
                </span>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">
                Cổng thông tin tương tác giới thiệu di sản văn hóa, danh lam
                thắng cảnh và tinh hoa ẩm thực tỉnh Hưng Yên dành cho học sinh
                và du khách.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">
                Điểm đến tiêu biểu
              </h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li>
                  <button
                    type="button"
                    onClick={() => handleQuickNavigate('pho-hien')}
                    className="hover:text-amber-300 transition-colors text-left"
                  >
                    Quần thể Di tích Phố Hiến
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleQuickNavigate('khoai-chau')}
                    className="hover:text-amber-300 transition-colors text-left"
                  >
                    Đền Đa Hòa & Dạ Trạch
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleQuickNavigate('van-lam')}
                    className="hover:text-amber-300 transition-colors text-left"
                  >
                    Chùa Nôm & Làng cổ Đại Đồng
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleQuickNavigate('van-giang')}
                    className="hover:text-amber-300 transition-colors text-left"
                  >
                    Làng hoa Xuân Quan & Ecopark
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">
                Thông tin Dự án Học tập
              </h4>
              <div className="bg-stone-800/70 p-4 rounded-xl border border-stone-700/80 text-sm space-y-1.5">
                <p className="text-amber-300 font-semibold">
                  Dự án Giáo dục Địa phương & Tin học
                </p>
                <p>Thực hiện: Nhóm Học sinh THPT tỉnh Hưng Yên</p>
                <p className="text-xs text-stone-400 pt-1">
                  Trải nghiệm tương tác React, Tailwind CSS và Canvas 3D Panorama.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 gap-4">
            <p>© 2026 Dự án Học tập Khám phá Văn hóa & Du lịch Hưng Yên.</p>
            <p>Bảng màu bản địa: Xanh Nhãn Lồng & Vàng Mật Ong Phố Hiến.</p>
          </div>
        </div>
      </footer>

      {/* 7. MODAL CHI TIẾT ĐỊA ĐIỂM / MÓN ĂN & TRÌNH XEM 3D */}
      <DetailModal target={modalTarget} onClose={() => setModalTarget(null)} />
    </div>
  );
}
