import React from 'react';
import { Series } from '../types';
import { ArrowLeft, PlayCircle, BookOpen, AlertCircle, Home } from 'lucide-react';

interface LessonViewProps {
  series: Series;
  lessonId: string;
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
  hasNext: boolean;
}

export const LessonView: React.FC<LessonViewProps> = ({ series, lessonId, onBack, onHome, onNext, hasNext }) => {
  const lesson = series.lessons.find(l => l.id === lessonId);

  if (!lesson) return <div>Không tìm thấy bài viết</div>;

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-8">
      {/* Navigation Bar */}
      <div className="flex items-center space-x-4 mb-8">
        <button 
            onClick={onHome}
            className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors group"
        >
            <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-gray-200 transition-colors mr-2">
                <Home size={16} />
            </div>
            Trang chủ
        </button>

        <span className="text-gray-300">/</span>

        <button 
            onClick={onBack}
            className="flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors group"
        >
            <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-orange-100 transition-colors mr-2">
               <ArrowLeft size={16} />
            </div>
            {series.title}
        </button>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Article Content - WordPress Integration Area */}
        <div className="lg:col-span-8">
            {/* Header */}
            <div className="mb-8 pb-8 border-b border-gray-100">
                <div className="flex items-center space-x-2 text-sm text-orange-600 font-bold mb-3 uppercase tracking-wider">
                   <BookOpen size={14} />
                   <span>Bài viết chi tiết</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                {lesson.title}
                </h1>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="bg-gray-100 px-3 py-1 rounded-full font-medium text-gray-600">
                        {series.level === 'Beginner' ? 'Cơ bản' : series.level === 'Intermediate' ? 'Trung bình' : 'Nâng cao'}
                    </span>
                    <span>•</span>
                    <span>{lesson.duration} đọc</span>
                    <span>•</span>
                    <span>Cập nhật: {series.lastUpdated}</span>
                </div>
            </div>

            {/* CONTENT RENDERING AREA */}
            {/* 
                Khi tích hợp WordPress:
                Dữ liệu từ API (ví dụ: post.content.rendered) sẽ được truyền vào `lesson.contentHtml`.
                Class `prose` (Tailwind Typography) sẽ tự động style các thẻ H1, H2, P, IMG, UL, OL...
                để giống hệt thiết kế mẫu.
            */}
            {lesson.contentHtml ? (
                <div 
                    className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-orange-600 hover:prose-a:text-orange-700 prose-img:rounded-2xl prose-strong:text-slate-900"
                    dangerouslySetInnerHTML={{ __html: lesson.contentHtml }}
                />
            ) : (
                /* Fallback Content if no HTML provided (Development Mode) */
                <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-orange-600 hover:prose-a:text-orange-700 prose-img:rounded-2xl">
                    <p className="lead text-xl text-gray-600 mb-8 font-medium italic border-l-4 border-orange-500 pl-4 bg-orange-50 py-4 pr-4 rounded-r-lg">
                        Bài viết này chưa có nội dung từ WordPress. Dưới đây là nội dung mẫu để xem trước giao diện.
                    </p>

                    <h3>1. Tổng quan về chủ đề</h3>
                    <p>
                        Chạy bộ đường dài đòi hỏi sự chuẩn bị kỹ lưỡng không chỉ về thể lực mà còn về kiến thức. Trong bài học này, chúng ta sẽ đi sâu vào các khía cạnh kỹ thuật giúp bạn tối ưu hóa hiệu suất chạy bộ của mình.
                    </p>
                    
                    <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-8 rounded-r-xl">
                        <h4 className="text-orange-800 font-bold mt-0 mb-2">Lưu ý quan trọng từ HLV</h4>
                        <p className="text-orange-700 m-0">
                            Luôn khởi động kỹ ít nhất 10-15 phút trước khi thực hiện các bài tập cường độ cao.
                        </p>
                    </div>

                    <h3>2. Phân tích kỹ thuật</h3>
                    <p>Để đạt được kết quả tốt nhất, bạn cần chú ý đến:</p>
                    <ul>
                        <li><strong>Tư thế chạy (Form):</strong> Giữ lưng thẳng, mắt nhìn về phía trước.</li>
                        <li><strong>Đáp chân (Landing):</strong> Tiếp đất bằng phần giữa bàn chân (mid-foot).</li>
                    </ul>
                    <p>
                       Kết thúc bài học tại đây.
                    </p>
                </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center">
                <button 
                   onClick={onBack}
                   className="hidden md:flex items-center text-gray-500 hover:text-gray-900 font-medium transition-colors"
                >
                    <ArrowLeft size={18} className="mr-2" /> Bài trước
                </button>

                {hasNext ? (
                    <button 
                        onClick={onNext}
                        className="bg-aura-gradient text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-1 transition-all flex items-center ml-auto"
                    >
                        Bài tiếp theo <PlayCircle size={20} className="ml-2 fill-white/20" />
                    </button>
                ) : (
                    <div className="bg-green-50 text-green-700 px-8 py-4 rounded-2xl font-bold flex items-center ml-auto border border-green-100">
                        <AlertCircle size={20} className="mr-2" />
                        Đã hoàn thành chủ đề
                    </div>
                )}
            </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24 space-y-8">
                {/* Related Series Card */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4">Trong cùng chủ đề</h3>
                    <ul className="space-y-3">
                        {series.lessons.map((l, idx) => (
                            <li key={l.id}>
                                <div 
                                    className={`flex items-start p-2 rounded-lg transition-colors cursor-pointer ${l.id === lessonId ? 'bg-orange-50 text-orange-700' : 'hover:bg-gray-50 text-gray-600'}`}
                                    onClick={() => l.id !== lessonId ? onNext() : null}
                                >
                                    <span className={`mr-3 font-mono text-sm ${l.id === lessonId ? 'text-orange-500 font-bold' : 'text-gray-400'}`}>
                                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                    </span>
                                    <span className="text-sm font-medium line-clamp-2">{l.title}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Promo / CTA */}
                <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                    <h3 className="font-bold text-lg mb-2 relative z-10">Đăng ký thành viên</h3>
                    <p className="text-slate-400 text-sm mb-4 relative z-10">Nhận thông báo bài viết mới và giáo án độc quyền hàng tuần.</p>
                    <button className="w-full py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors relative z-10">
                        Đăng ký ngay
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};