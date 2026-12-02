import vanMieuImg from '../assets/images/place_van_mieu_xich_dang_1796175396377.jpg';
import chuaNomImg from '../assets/images/place_chua_nom_bridge_1796175396321.jpg';
import denDaHoaImg from '../assets/images/place_den_da_hoa_river_1796175397114.jpg';
import nhanLongImg from '../assets/images/food_nhan_long_hung_yen_1796175397421.jpg';
import bunThangImg from '../assets/images/food_bun_thang_pho_hien_1796175398898.jpg';
import heroPanoramaImg from '../assets/images/hero_hung_yen_panorama_1796175394068.jpg';

export type RegionKey =
  | 'all'
  | 'pho-hien'
  | 'van-giang'
  | 'khoai-chau'
  | 'tien-lu'
  | 'van-lam';

export type SceneTheme =
  | 'temple'
  | 'pagoda'
  | 'river'
  | 'garden'
  | 'lotus'
  | 'lake';

export type VisualArtVariant =
  | 'xuan-quan'
  | 'hai-trieu'
  | 'ho-ban-nguyet'
  | 'ga-dong-tao'
  | 'tuong-ban';

export interface Destination {
  id: string;
  region: Exclude<RegionKey, 'all'>;
  regionName: string;
  name: string;
  highlight: string;
  mustTryFood: string;
  image?: string;
  artVariant?: VisualArtVariant;
  history: string;
  culture: string;
  travelTip: string;
  sceneTheme: SceneTheme;
}

export interface FoodItem {
  id: string;
  name: string;
  tag: string;
  shortDesc: string;
  image?: string;
  artVariant?: VisualArtVariant;
  taste: string;
  recipe: string;
  howToEat: string;
  location: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const HERO_IMAGE = heroPanoramaImg;

export const REGION_FILTERS: { key: RegionKey; label: string }[] = [
  { key: 'all', label: 'Tất cả địa điểm' },
  { key: 'pho-hien', label: 'TP. Hưng Yên (Phố Hiến)' },
  { key: 'van-giang', label: 'Huyện Văn Giang' },
  { key: 'khoai-chau', label: 'Huyện Khoái Châu' },
  { key: 'tien-lu', label: 'Huyện Tiên Lữ' },
  { key: 'van-lam', label: 'Huyện Văn Lâm' },
];

export const DESTINATIONS_DATA: Destination[] = [
  {
    id: 'van-mieu-xich-dang',
    region: 'pho-hien',
    regionName: 'TP. Hưng Yên',
    name: 'Văn Miếu Xích Đằng & Phố Hiến',
    highlight:
      'Biểu tượng truyền thống hiếu học vùng Sơn Nam xưa, lưu giữ 9 tấm bia tiến sĩ cổ kính.',
    mustTryFood: 'Bún thang lươn Phố Hiến & Nhãn lồng',
    image: vanMieuImg,
    history:
      'Được xây dựng từ thế kỷ XVII và trùng tu lớn năm 1839, Văn Miếu Xích Đằng là nơi tôn vinh Khổng Tử và các bậc hiền tài xứ Sơn Nam. Nơi đây từng là trung tâm văn hóa rực rỡ của thương cảng Phố Hiến sầm uất.',
    culture:
      'Hằng năm vào dịp đầu xuân, lễ hội Văn Miếu thu hút đông đảo học sinh, sinh viên về xin chữ đầu năm, dâng hương cầu đỗ đạt và thưởng thức hát ca trù truyền thống.',
    travelTip:
      'Nên ghé thăm vào buổi sáng sớm (7h30 - 9h30) để tận hưởng không khí thanh tịnh dưới tán nhãn cổ thụ, sau đó đi bộ ra hồ Bán Nguyệt thưởng thức bún thang lươn.',
    sceneTheme: 'temple',
  },
  {
    id: 'chua-nom',
    region: 'van-lam',
    regionName: 'Huyện Văn Lâm',
    name: 'Chùa Nôm & Làng Cổ Đại Đồng',
    highlight:
      'Ngôi cổ tự nghìn năm tuổi với hơn 100 pho tượng đất nung kỳ vĩ và cây cầu đá 9 nhịp.',
    mustTryFood: 'Bánh tẻ làng Chờ & Tương Bần',
    image: chuaNomImg,
    history:
      'Chùa Nôm (Linh Thông Cổ Tự) nổi tiếng với hệ thống tượng đất nung mang đậm nghệ thuật điêu khắc dân gian Việt Nam, trải qua nhiều trận đại hồng thủy nhưng vẫn nguyên vẹn kỳ lạ.',
    culture:
      'Quần thể làng Nôm còn lưu giữ cổng làng cổ kính, đình Tam Giang, giếng nước sân đình và chợ Nôm họp theo phiên truyền thống mang đậm hồn quê Bắc Bộ.',
    travelTip:
      'Trang phục lịch sự khi vào chùa. Bạn có thể kết hợp tham quan làng nghề tương Bần Yên Nhân cách đó chỉ khoảng 10km.',
    sceneTheme: 'pagoda',
  },
  {
    id: 'den-da-hoa',
    region: 'khoai-chau',
    regionName: 'Huyện Khoái Châu',
    name: 'Đền Đa Hòa - Dạ Trạch',
    highlight:
      'Di tích gắn liền với truyền thuyết tình yêu bất tử của Chử Đồng Tử và công chúa Tiên Dung.',
    mustTryFood: 'Gà Đông Tảo tiến vua',
    image: denDaHoaImg,
    history:
      'Nằm bên bờ sông Hồng trù phú, đền Đa Hòa được xây dựng theo kiến trúc "nội công ngoại quốc" với 18 nóc nhà tượng trưng cho 18 đời Hùng Vương.',
    culture:
      'Lễ hội Chử Đồng Tử - Tiên Dung diễn ra vào tháng 2 Âm lịch hằng năm là một trong 16 lễ hội lớn nhất cả nước, nổi bật với nghi lễ rước nước trên sông Hồng.',
    travelTip:
      'Từ đền Đa Hòa, bạn chỉ mất vài phút di chuyển sang xã Đông Tảo để tận mắt chiêm ngưỡng giống gà chân to quý hiếm.',
    sceneTheme: 'river',
  },
  {
    id: 'lang-hoa-xuan-quan',
    region: 'van-giang',
    regionName: 'Huyện Văn Giang',
    name: 'Làng Hoa Xuân Quan & Đô Thị Xanh',
    highlight:
      'Thủ phủ hoa cây cảnh lớn nhất miền Bắc hòa quyện cùng không gian sinh thái hiện đại.',
    mustTryFood: 'Bánh cuốn Phú Thị & Nem chua',
    artVariant: 'xuan-quan',
    history:
      'Từ vùng đất bãi bồi ven sông Hồng, người dân Xuân Quan đã biến nơi đây thành vựa hoa nghệ thuật cung cấp cho khắp các tỉnh thành mỗi dịp lễ Tết.',
    culture:
      'Sự giao thoa độc đáo giữa nét cần cù của làng nghề truyền thống và không gian công viên hồ Thiên Nga xanh mát dành cho các buổi dã ngoại cuối tuần của học sinh.',
    travelTip:
      'Thời điểm đẹp nhất để check-in là từ tháng 11 đến tháng 2 dương lịch khi hàng trăm loài hoa khoe sắc rực rỡ.',
    sceneTheme: 'garden',
  },
  {
    id: 'dam-sen-tien-lu',
    region: 'tien-lu',
    regionName: 'Huyện Tiên Lữ',
    name: 'Đền Trần & Đầm Sen Hải Triều',
    highlight:
      'Không gian sinh thái bát ngát hương sen cùng di tích thờ Hưng Đạo Đại Vương Trần Quốc Tuấn.',
    mustTryFood: 'Chè hạt sen long nhãn Hưng Yên',
    artVariant: 'hai-trieu',
    history:
      'Tiên Lữ là vùng đất cổ giàu truyền thống cách mạng và văn hiến, lưu giữ nhiều ngôi đình, đền thờ các danh tướng thời Trần với kiến trúc gỗ chạm khắc tinh xảo.',
    culture:
      'Vào mùa hè, đầm sen nở rộ tạo nên khung cảnh thanh bình, là nơi cung cấp nguồn hạt sen bở bùi kết hợp cùng nhãn lồng tạo nên món chè trứ danh.',
    travelTip:
      'Nên đi vào sáng sớm mùa hè (tháng 5 - tháng 7) để ngắm sen nở đẹp nhất và thưởng thức trà ướp sen tươi.',
    sceneTheme: 'lotus',
  },
  {
    id: 'ho-ban-nguyet',
    region: 'pho-hien',
    regionName: 'TP. Hưng Yên',
    name: 'Hồ Bán Nguyệt & Đền Mẫu',
    highlight:
      'Trái tim cảnh quan của thành phố Hưng Yên với cây đa cổ thụ hàng trăm năm tuổi.',
    mustTryFood: 'Chả gà Tiểu Quan & Bánh dày làng Gàu',
    artVariant: 'ho-ban-nguyet',
    history:
      'Hồ Bán Nguyệt có hình vầng trăng khuyết nằm ngay trước Đền Mẫu – ngôi đền linh thiêng thờ Dương Quý Phi từ thế kỷ XIII.',
    culture:
      'Khu vực quanh hồ là không gian sinh hoạt văn hóa cộng đồng sôi động về đêm với ánh đèn lung linh soi bóng xuống mặt nước.',
    travelTip:
      'Buổi tối dạo quanh bờ hồ rất mát mẻ, có nhiều quán ăn vặt đặc sản địa phương giá cả phải chăng phù hợp với học sinh.',
    sceneTheme: 'lake',
  },
];

export const FOODS_DATA: FoodItem[] = [
  {
    id: 'nhan-long',
    name: 'Nhãn Lồng Hưng Yên',
    tag: 'Đặc sản Tiến Vua',
    shortDesc: 'Cùi dày, giòn sần sật, ráo nước và ngọt thơm như mật ong.',
    image: nhanLongImg,
    taste:
      'Vị ngọt thanh khiết không gắt, lớp cùi trắng ngà dày dặn ôm lấy hạt nhỏ màu đen nhánh, khi ăn cảm nhận rõ độ giòn tan và hương thơm dịu nhẹ.',
    recipe:
      'Cách làm Chè Sen Nhãn Lồng đơn giản: Ninh mềm 100g hạt sen tươi với đường phèn. Nhãn lồng bóc vỏ, dùng dao nhọn khéo léo tách bỏ hạt giữ nguyên cùi, nhồi hạt sen vào giữa rồi thả vào nước sen đun sôi nhẹ 2 phút.',
    howToEat:
      'Thưởng thức tươi ngay khi vừa hái vào tháng 7 - 8 Âm lịch, hoặc ướp lạnh cùng chè hạt sen vào những ngày nắng nóng.',
    location:
      'Vườn nhãn cổ Hồng Châu, Tân Hưng (TP. Hưng Yên) và vùng bãi sông Hồng huyện Khoái Châu.',
  },
  {
    id: 'bun-thang-luon',
    name: 'Bún Thang Lươn Phố Hiến',
    tag: 'Tinh hoa ẩm thực',
    shortDesc:
      'Sự kết hợp hài hòa giữa lươn đồng giòn rụm, trứng tráng mỏng, giò lụa và nước dùng cua.',
    image: bunThangImg,
    taste:
      'Nước dùng ngọt thanh tự nhiên từ xương ống, cua đồng và sá sùng, quyện với vị béo bùi của lươn xào nghệ và chút cay nồng của mắm tôm, rau răm.',
    recipe:
      'Lươn đồng làm sạch, lọc xương, ướp nghệ gừng rồi rán giòn hoặc xào săn. Bún rối chần nóng, xếp lên trên lươn, trứng rán thái chỉ, giò lụa, thịt ba chỉ luộc rồi chan nước dùng sôi sùng sục.',
    howToEat:
      'Ăn nóng vào buổi sáng, thêm một chút tinh dầu cà cuống (nếu có), chanh tươi và ớt chưng để dậy trọn hương vị.',
    location:
      'Khu vực đường Điện Biên, Trưng Trắc và quanh Hồ Bán Nguyệt (TP. Hưng Yên).',
  },
  {
    id: 'ga-dong-tao',
    name: 'Gà Đông Tảo',
    tag: 'Sản vật quý hiếm',
    shortDesc:
      'Giống gà tiến vua nổi tiếng với đôi chân to xù xì, thịt chắc ngọt đậm đà.',
    artVariant: 'ga-dong-tao',
    taste:
      'Thịt gà đỏ hồng tự nhiên, thớ thịt săn chắc nhưng không dai, da giòn sần sật và hoàn toàn không có mỡ thừa.',
    recipe:
      'Món Gà Đông Tảo hấp sả gừng: Làm sạch gà, xát muối gừng cho thơm, lót sả đập dập và lá chanh dưới đáy nồi, hấp cách thủy khoảng 40-45 phút để giữ trọn độ ngọt.',
    howToEat:
      'Chấm cùng muối tiêu chanh lá chanh thái chỉ. Phần chân gà hầm thuốc bắc hoặc làm gỏi bóp thấu cực kỳ bổ dưỡng.',
    location: 'Xã Đông Tảo, huyện Khoái Châu, tỉnh Hưng Yên.',
  },
  {
    id: 'tuong-ban',
    name: 'Tương Bần Yên Nhân',
    tag: 'Gia vị truyền thống',
    shortDesc:
      'Thứ nước chấm vàng sóng sánh được ủ từ gạo nếp cái hoa vàng, đỗ tương và muối sạch.',
    artVariant: 'tuong-ban',
    taste:
      'Vị ngọt hậu của gạo nếp lên men tự nhiên, bùi béo của đỗ tương rang và mặn mà vừa phải, hương thơm nồng ấm đặc trưng.',
    recipe:
      'Gạo nếp đồ xôi ủ mốc vàng tươi; đỗ tương rang chín vàng, xay vỡ và ngâm nước muối 7 ngày; sau đó trộn đều hai nguyên liệu, phơi nắng ngoài chum sành từ 1-2 tháng.',
    howToEat:
      'Dùng làm nước chấm rau muống luộc, cà pháo, thịt bê thui hoặc dùng để kho cá trắm, cá chép rất đậm đà.',
    location: 'Phường Bần Yên Nhân, thị xã Mỹ Hào, tỉnh Hưng Yên.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question:
      'Câu 1: Câu ca dao nổi tiếng nào nhắc đến sự phồn hoa của Hưng Yên xưa?',
    options: [
      'Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến',
      'Nhất Thanh, nhì Nghệ, tam Thăng Long',
      'Đường về xứ Nghệ quanh quanh',
      'Gió đưa cành trúc la đà',
    ],
    correct: 0,
    explanation:
      'Chính xác! Thế kỷ XVII, Phố Hiến là thương cảng quốc tế sầm uất chỉ đứng sau kinh thành Thăng Long (Kinh Kỳ).',
  },
  {
    question:
      'Câu 2: Loại trái cây đặc sản nào của Hưng Yên từng được dùng để tiến vua?',
    options: [
      'Vải thiều Lục Ngạn',
      'Nhãn lồng Hưng Yên',
      'Bưởi Diễn',
      'Na Chi Lăng',
    ],
    correct: 1,
    explanation:
      'Chuẩn luôn! Nhãn lồng Hưng Yên nổi tiếng với cùi dày, giòn, ráo nước và ngọt thơm như mật ong.',
  },
  {
    question:
      'Câu 3: Đền Đa Hòa và Đền Dạ Trạch (Khoái Châu) gắn liền với truyền thuyết nào?',
    options: [
      'Sơn Tinh - Thủy Tinh',
      'Thánh Gióng đánh giặc Ân',
      'Chử Đồng Tử và Công chúa Tiên Dung',
      'Sự tích Trầu Cau',
    ],
    correct: 2,
    explanation:
      "Tuyệt vời! Đây là di tích thờ Đức Thánh Chử Đồng Tử – một trong 'Tứ bất tử' của tín ngưỡng dân gian Việt Nam.",
  },
  {
    question:
      'Câu 4: Ngôi chùa cổ nào ở huyện Văn Lâm nổi tiếng với hơn 100 pho tượng đất nung kỳ vĩ?',
    options: ['Chùa Hương', 'Chùa Bái Đính', 'Chùa Nôm', 'Chùa Một Cột'],
    correct: 2,
    explanation:
      'Đúng rồi! Chùa Nôm (Linh Thông Cổ Tự) sở hữu quần thể tượng đất nung nghệ thuật độc nhất vô nhị.',
  },
  {
    question:
      'Câu 5: Giống gà quý hiếm nào có xuất xứ tại huyện Khoái Châu, tỉnh Hưng Yên?',
    options: ['Gà Hồ', 'Gà Đông Tảo', 'Gà Ri', 'Gà Mía'],
    correct: 1,
    explanation:
      'Xuất sắc! Gà Đông Tảo với đôi chân to khỏe đặc trưng là đặc sản trứ danh của huyện Khoái Châu.',
  },
];
