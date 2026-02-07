import React, { useState } from 'react';
import { ViewState } from './types';
import { LEARNING_SERIES } from './constants';
import { Header } from './components/Header';
import { SeriesCard } from './components/SeriesCard';
import { SeriesDetail } from './components/SeriesDetail';
import { LessonView } from './components/LessonView';
import { Search, Sparkles, BookOpen, Users } from 'lucide-react';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({
    currentView: 'home',
    activeSeriesId: null,
    activeLessonId: null,
  });

  const handleHomeClick = () => {
    setViewState({ currentView: 'home', activeSeriesId: null, activeLessonId: null });
  };

  const handleSeriesClick = (seriesId: string) => {
    setViewState({ currentView: 'series_detail', activeSeriesId: seriesId, activeLessonId: null });
    window.scrollTo(0,0);
  };

  const handleLessonSelect = (lessonId: string) => {
    setViewState(prev => ({ ...prev, currentView: 'lesson_detail', activeLessonId: lessonId }));
    window.scrollTo(0,0);
  };

  const handleBackToSeries = () => {
    setViewState(prev => ({ ...prev, currentView: 'series_detail', activeLessonId: null }));
    window.scrollTo(0,0);
  };

  const handleNextLesson = () => {
      const currentSeries = LEARNING_SERIES.find(s => s.id === viewState.activeSeriesId);
      if (!currentSeries || !viewState.activeLessonId) return;

      const currentIndex = currentSeries.lessons.findIndex(l => l.id === viewState.activeLessonId);
      if (currentIndex >= 0 && currentIndex < currentSeries.lessons.length - 1) {
          const nextLesson = currentSeries.lessons[currentIndex + 1];
          handleLessonSelect(nextLesson.id);
      }
  };

  // Derived state
  const activeSeries = LEARNING_SERIES.find(s => s.id === viewState.activeSeriesId);
  const activeLessonIndex = activeSeries?.lessons.findIndex(l => l.id === viewState.activeLessonId) ?? -1;
  const hasNextLesson = activeSeries ? activeLessonIndex < activeSeries.lessons.length - 1 : false;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header onHomeClick={handleHomeClick} />

      <main className="flex-grow">
        {viewState.currentView === 'home' && (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* Hero Section */}
            <div className="relative mb-24">
              {/* Decorative Background Blobs */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-10 left-1/4 w-96 h-96 bg-yellow-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute top-10 right-1/4 w-96 h-96 bg-orange-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-100/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
              </div>

              {/* Main Content */}
              <div className="relative z-10 text-center max-w-5xl mx-auto pt-10">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-orange-100 shadow-sm text-orange-600 text-xs font-bold uppercase tracking-widest mb-8">
                  <Sparkles size={14} className="mr-2" /> Học viện Marathon 4.0
                </div>

                <h1 className="flex flex-col items-center mb-8">
                  <span className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9] mb-4">
                    Bứt Phá Giới Hạn Marathon
                  </span>
                  <span className="text-xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600 tracking-widest uppercase">
                    Với Kiến Thức Chuẩn Khoa Học
                  </span>
                </h1>

                <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                  Truy cập kho tàng giáo án tập luyện, chiến lược dinh dưỡng và bí quyết phục hồi từ chuyên gia. Tích hợp AI Coach giúp bạn tập luyện thông minh hơn.
                </p>

                {/* Mock Search Bar */}
                <div className="max-w-2xl mx-auto mb-12 relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-5 bg-white border border-gray-100 rounded-2xl text-gray-900 placeholder-gray-400 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] focus:outline-none focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 transition-all duration-300"
                    placeholder="Tìm kiếm chủ đề (VD: Giáo án Sub 4, Gel, Dinh dưỡng...)"
                  />
                  <div className="absolute inset-y-2.5 right-2.5">
                    <button className="h-full px-8 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all hover:scale-105 shadow-md">
                      Tìm kiếm
                    </button>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-semibold text-gray-500">
                  <div className="flex items-center bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100 hover:border-orange-100 transition-colors">
                    <BookOpen size={18} className="mr-2 text-orange-500" />
                    <span>20+ Chủ đề chuyên sâu</span>
                  </div>
                  <div className="flex items-center bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100 hover:border-orange-100 transition-colors">
                    <Users size={18} className="mr-2 text-orange-500" />
                    <span>Giáo trình chuẩn quốc tế</span>
                  </div>
                  <div className="flex items-center bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100 hover:border-orange-100 transition-colors">
                    <Sparkles size={18} className="mr-2 text-orange-500" />
                    <span>Tích hợp AI hỗ trợ</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List Header */}
            <div className="flex items-end justify-between mb-10 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Khám phá lộ trình</h2>
                <p className="text-slate-500 mt-1">Chọn chủ đề phù hợp với mục tiêu của bạn</p>
              </div>
              <span className="hidden md:block px-4 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-600 uppercase tracking-wide">
                {LEARNING_SERIES.length} Series
              </span>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {LEARNING_SERIES.map(series => (
                <SeriesCard 
                  key={series.id} 
                  series={series} 
                  onClick={handleSeriesClick} 
                />
              ))}
            </div>
          </div>
        )}

        {viewState.currentView === 'series_detail' && activeSeries && (
          <SeriesDetail 
            series={activeSeries} 
            onBack={handleHomeClick} 
            onLessonSelect={handleLessonSelect} 
          />
        )}

        {viewState.currentView === 'lesson_detail' && activeSeries && viewState.activeLessonId && (
          <LessonView 
            series={activeSeries}
            lessonId={viewState.activeLessonId}
            onBack={handleBackToSeries}
            onHome={handleHomeClick}
            onNext={handleNextLesson}
            hasNext={hasNextLesson}
          />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-12">
        <div className="max-w-[1280px] mx-auto px-4 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Marathon Master Hub. Bảo lưu mọi quyền.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;