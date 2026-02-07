import { Series } from './types';

export const LEARNING_SERIES: Series[] = [
  {
    id: 's1',
    title: 'Giáo án & Luyện tập Marathon',
    description: 'Các giáo án từ cơ bản đến nâng cao (Sub 3, Sub 4) và các bài tập bổ trợ quan trọng.',
    category: 'Training',
    level: 'Intermediate',
    iconName: 'Activity',
    lastUpdated: '10/05/2024',
    lessons: [
      { id: 'l1-1', title: 'Cấu trúc chu kỳ huấn luyện 16 tuần', duration: '15 min' },
      { id: 'l1-2', title: 'Bài tập Long Run: Chạy bao nhiêu là đủ?', duration: '12 min' },
      { id: 'l1-3', title: 'Interval & Tempo: Tăng tốc độ thế nào?', duration: '14 min' },
      { id: 'l1-4', title: 'Tapering: Giảm khối lượng trước ngày đua', duration: '10 min' },
    ]
  },
  {
    id: 's2',
    title: 'Dinh dưỡng – Nước – Gel Năng lượng',
    description: 'Chiến lược nạp năng lượng trước, trong và sau khi chạy để tránh "đụng tường".',
    category: 'Nutrition',
    level: 'Advanced',
    iconName: 'Zap',
    lastUpdated: '12/05/2024',
    lessons: [
      { id: 'l2-1', title: 'Carb-loading: Nạp tinh bột đúng cách', duration: '10 min' },
      { id: 'l2-2', title: 'Chiến thuật sử dụng Gel năng lượng', duration: '8 min' },
      { id: 'l2-3', title: 'Hydrat hóa: Uống nước và điện giải', duration: '12 min' },
      { id: 'l2-4', title: 'Dinh dưỡng phục hồi sau Race', duration: '9 min' },
    ]
  },
  {
    id: 's3',
    title: 'Chấn thương – An toàn – Sức khỏe',
    description: 'Nhận biết, phòng tránh và xử lý các chấn thương phổ biến trong chạy bộ.',
    category: 'Health',
    level: 'Intermediate',
    iconName: 'Heart',
    lastUpdated: '08/05/2024',
    lessons: [
      { id: 'l3-1', title: 'IT Band & Shin Splints: Nguyên nhân & Xử lý', duration: '15 min' },
      { id: 'l3-2', title: 'Đau đầu gối (Runner’s Knee)', duration: '12 min' },
      { id: 'l3-3', title: 'Dấu hiệu quá tải (Overtraining)', duration: '10 min' },
      { id: 'l3-4', title: 'Sơ cứu chuột rút trên đường chạy', duration: '8 min' },
    ]
  },
  {
    id: 's4',
    title: 'Marathon cho Người Mới Bắt Đầu',
    description: 'Hướng dẫn nhập môn cho những ai lần đầu chinh phục 42km.',
    category: 'Beginner',
    level: 'Beginner',
    iconName: 'Flag',
    lastUpdated: '15/05/2024',
    lessons: [
      { id: 'l4-1', title: 'Từ 5K lên 42K: Lộ trình bao lâu?', duration: '10 min' },
      { id: 'l4-2', title: 'Thuật ngữ chạy bộ cơ bản', duration: '8 min' },
      { id: 'l4-3', title: 'Chuẩn bị tâm lý cho First Marathon', duration: '12 min' },
    ]
  },
  {
    id: 's5',
    title: 'Chiến thuật & Pace thi đấu',
    description: 'Cách phân phối sức (Pacing) để đạt thành tích tốt nhất (Negative Split).',
    category: 'Strategy',
    level: 'Advanced',
    iconName: 'TrendingUp',
    lastUpdated: '01/05/2024',
    lessons: [
      { id: 'l5-1', title: 'Xây dựng biểu đồ Pace (Race Plan)', duration: '14 min' },
      { id: 'l5-2', title: 'Chiến thuật Negative Split', duration: '10 min' },
      { id: 'l5-3', title: 'Xử lý khi "đụng tường" ở km 30', duration: '12 min' },
    ]
  },
  {
    id: 's6',
    title: 'Giày chạy & Trang bị Marathon',
    description: 'Review và tư vấn chọn giày Carbon, quần áo, phụ kiện tối ưu.',
    category: 'Gear',
    level: 'Beginner',
    iconName: 'ShoppingBag',
    lastUpdated: '18/05/2024',
    lessons: [
      { id: 'l6-1', title: 'Phân loại giày: Daily, Tempo & Race', duration: '15 min' },
      { id: 'l6-2', title: 'Giày Carbon có thực sự giúp chạy nhanh hơn?', duration: '12 min' },
      { id: 'l6-3', title: 'Chọn tất và tránh phồng rộp (Blisters)', duration: '8 min' },
    ]
  },
  {
    id: 's7',
    title: 'Thành tích – Sub – PB Marathon',
    description: 'Bí quyết để phá vỡ các giới hạn bản thân: Sub 3, Sub 3:30, Sub 4.',
    category: 'Performance',
    level: 'Advanced',
    iconName: 'Trophy',
    lastUpdated: '20/04/2024',
    lessons: [
      { id: 'l7-1', title: 'Yếu tố quyết định để đạt Sub 3', duration: '15 min' },
      { id: 'l7-2', title: 'Cải thiện guồng chân (Cadence)', duration: '10 min' },
      { id: 'l7-3', title: 'Tối ưu hóa VO2 Max', duration: '12 min' },
    ]
  },
  {
    id: 's8',
    title: 'Marathon & Thời tiết',
    description: 'Kinh nghiệm chạy trong các điều kiện khắc nghiệt: Nắng nóng, Mưa, Lạnh.',
    category: 'Environment',
    level: 'Intermediate',
    iconName: 'Cloud',
    lastUpdated: '22/05/2024',
    lessons: [
      { id: 'l8-1', title: 'Chạy dưới trời mưa: Ưu và Nhược', duration: '8 min' },
      { id: 'l8-2', title: 'Heat Training: Thích nghi với nhiệt độ cao', duration: '12 min' },
      { id: 'l8-3', title: 'Giữ ấm khi chạy mùa đông', duration: '10 min' },
    ]
  },
  {
    id: 's9',
    title: 'Phục hồi & Hồi phục Sau Marathon',
    description: 'Làm gì sau khi qua vạch đích để cơ thể hồi phục nhanh nhất?',
    category: 'Recovery',
    level: 'Beginner',
    iconName: 'Battery',
    lastUpdated: '11/05/2024',
    lessons: [
      { id: 'l9-1', title: '24 giờ vàng sau khi hoàn thành 42km', duration: '10 min' },
      { id: 'l9-2', title: 'Massage và Foam Rolling', duration: '15 min' },
      { id: 'l9-3', title: 'Giấc ngủ và sự phát triển cơ bắp', duration: '8 min' },
    ]
  },
  {
    id: 's10',
    title: 'Marathon tại Việt Nam & Các Giải Chạy',
    description: 'Thông tin về các giải chạy lớn (VnExpress, Longbien, Techcombank...).',
    category: 'Events',
    level: 'Beginner',
    iconName: 'MapPin',
    lastUpdated: '25/05/2024',
    lessons: [
      { id: 'l10-1', title: 'Top 5 giải Marathon đẹp nhất Việt Nam', duration: '10 min' },
      { id: 'l10-2', title: 'Kinh nghiệm du lịch kết hợp chạy bộ (Runation)', duration: '12 min' },
      { id: 'l10-3', title: 'Đánh giá đường chạy Longbien Marathon', duration: '8 min' },
    ]
  },
  {
    id: 's11',
    title: 'Tâm lý – Trải nghiệm – Cảm xúc Runner',
    description: 'Khía cạnh tinh thần của môn chạy đường dài.',
    category: 'Psychology',
    level: 'Intermediate',
    iconName: 'Smile',
    lastUpdated: '05/05/2024',
    lessons: [
      { id: 'l11-1', title: 'Vượt qua nỗi cô đơn trong các bài Long Run', duration: '10 min' },
      { id: 'l11-2', title: 'Cảm xúc tại vạch đích (Finish Line)', duration: '8 min' },
      { id: 'l11-3', title: 'Thiền trong khi chạy (Running Meditation)', duration: '12 min' },
    ]
  },
  {
    id: 's12',
    title: 'Cộng đồng – CLB – Chạy Nhóm',
    description: 'Văn hóa chạy bộ cộng đồng và lợi ích của việc tham gia CLB.',
    category: 'Community',
    level: 'Beginner',
    iconName: 'Users',
    lastUpdated: '28/04/2024',
    lessons: [
      { id: 'l12-1', title: 'Lợi ích của việc có Pacer dẫn tốc', duration: '8 min' },
      { id: 'l12-2', title: 'Văn hóa ứng xử trên đường chạy', duration: '10 min' },
      { id: 'l12-3', title: 'Tìm kiếm CLB chạy bộ phù hợp', duration: '6 min' },
    ]
  },
  {
    id: 's13',
    title: 'Công nghệ – Đồng hồ – Dữ liệu – AI',
    description: 'Ứng dụng Garmin, Coros, Strava và AI vào việc tập luyện.',
    category: 'Technology',
    level: 'Advanced',
    iconName: 'Watch',
    lastUpdated: '30/05/2024',
    lessons: [
      { id: 'l13-1', title: 'Hiểu các chỉ số: HR Zones, Cadence, Power', duration: '15 min' },
      { id: 'l13-2', title: 'So sánh hệ sinh thái Garmin và Coros', duration: '12 min' },
      { id: 'l13-3', title: 'Sử dụng AI để lập kế hoạch tập luyện', duration: '10 min' },
    ]
  },
  {
    id: 's14',
    title: 'Marathon cho Người Lớn Tuổi',
    description: 'Chạy bộ an toàn và hiệu quả cho độ tuổi 40, 50 và 60+.',
    category: 'Special Groups',
    level: 'Beginner',
    iconName: 'UserPlus',
    lastUpdated: '14/05/2024',
    lessons: [
      { id: 'l14-1', title: 'Lợi ích tim mạch cho tuổi trung niên', duration: '10 min' },
      { id: 'l14-2', title: 'Điều chỉnh giáo án theo độ tuổi', duration: '12 min' },
      { id: 'l14-3', title: 'Cân bằng giữa gia đình, công việc và đam mê', duration: '8 min' },
    ]
  },
  {
    id: 's15',
    title: 'Tổ chức Giải Marathon & Hậu Trường',
    description: 'Góc nhìn từ ban tổ chức: Cung đường, y tế, tiếp nước.',
    category: 'Organization',
    level: 'Intermediate',
    iconName: 'Briefcase',
    lastUpdated: '19/05/2024',
    lessons: [
      { id: 'l15-1', title: 'Quy trình đo đạc đường chạy chuẩn AIMS', duration: '10 min' },
      { id: 'l15-2', title: 'Hệ thống tính giờ (Chip Timing) hoạt động thế nào?', duration: '8 min' },
      { id: 'l15-3', title: 'Công tác y tế và an toàn đường đua', duration: '12 min' },
    ]
  },
  {
    id: 's16',
    title: 'Chi phí – Tài chính – Kinh tế Marathon',
    description: 'Đầu tư bao nhiêu cho đam mê này? Bib, giày, đi lại.',
    category: 'Finance',
    level: 'Intermediate',
    iconName: 'DollarSign',
    lastUpdated: '03/05/2024',
    lessons: [
      { id: 'l16-1', title: 'Tổng chi phí cho một năm chạy bộ', duration: '8 min' },
      { id: 'l16-2', title: 'Tại sao giá vé (Bib) ngày càng tăng?', duration: '10 min' },
      { id: 'l16-3', title: 'Săn vé Early Bird và các mẹo tiết kiệm', duration: '6 min' },
    ]
  },
  {
    id: 's17',
    title: 'Tranh luận & Quan điểm Trái chiều',
    description: 'Những chủ đề gây tranh cãi: Bib lậu, chạy thuê, cheating.',
    category: 'Debate',
    level: 'Advanced',
    iconName: 'MessageCircle',
    lastUpdated: '21/05/2024',
    lessons: [
      { id: 'l17-1', title: 'Bib chính chủ vs Bib sang nhượng', duration: '10 min' },
      { id: 'l17-2', title: 'Vấn nạn xả rác trên đường chạy', duration: '8 min' },
      { id: 'l17-3', title: 'Gian lận thành tích (Cheating) và hệ lụy', duration: '12 min' },
    ]
  },
  {
    id: 's18',
    title: 'Xu hướng – Tương lai – Virtual Run',
    description: 'Tương lai của Marathon và các hình thức chạy trực tuyến.',
    category: 'Trends',
    level: 'Intermediate',
    iconName: 'Rocket',
    lastUpdated: '26/05/2024',
    lessons: [
      { id: 'l18-1', title: 'Sự trỗi dậy của chạy bộ phong trào', duration: '10 min' },
      { id: 'l18-2', title: 'Virtual Run: Ảo nhưng mồ hôi thật', duration: '8 min' },
      { id: 'l18-3', title: 'Du lịch thể thao (Sports Tourism)', duration: '12 min' },
    ]
  },
  {
    id: 's19',
    title: 'Câu chuyện – Truyền cảm hứng Runner',
    description: 'Những tấm gương nghị lực và hành trình thay đổi bản thân.',
    category: 'Inspiration',
    level: 'Beginner',
    iconName: 'BookOpen',
    lastUpdated: '29/05/2024',
    lessons: [
      { id: 'l19-1', title: 'Eliud Kipchoge: Không có giới hạn', duration: '10 min' },
      { id: 'l19-2', title: 'Từ người béo phì đến Finisher 42K', duration: '12 min' },
      { id: 'l19-3', title: 'Chạy bộ để chữa lành', duration: '8 min' },
    ]
  },
  {
    id: 's20',
    title: 'Marathon & Lối sống',
    description: 'Chạy bộ ảnh hưởng thế nào đến cuộc sống, công việc và hạnh phúc.',
    category: 'Lifestyle',
    level: 'Beginner',
    iconName: 'Sun',
    lastUpdated: '31/05/2024',
    lessons: [
      { id: 'l20-1', title: 'Dậy sớm chạy bộ thay đổi cuộc đời bạn', duration: '8 min' },
      { id: 'l20-2', title: 'Ăn sạch, Sống xanh và Chạy bộ', duration: '10 min' },
      { id: 'l20-3', title: 'Kỷ luật trong chạy bộ và công việc', duration: '12 min' },
    ]
  }
];