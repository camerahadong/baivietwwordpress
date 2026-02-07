import React from 'react';
import { Series } from '../types';
import { DynamicIcon } from './Icons';
import { PlayCircle, Clock, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface SeriesDetailProps {
  series: Series;
  onBack: () => void;
  onLessonSelect: (lessonId: string) => void;
}

export const SeriesDetail: React.FC<SeriesDetailProps> = ({ series, onBack, onLessonSelect }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Series Header Banner */}
      <div className="bg-white border-b border-gray-200 shadow-sm relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
            <button 
                onClick={onBack}
                className="mb-8 flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors group"
            >
                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-2 group-hover:bg-orange-100 transition-colors">
                    <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" /> 
                </span>
                Quay lại Trang chủ
            </button>

            <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white shadow-xl shadow-orange-200 mb-6 md:mb-0 shrink-0 transform rotate-3">
                    <DynamicIcon name={series.iconName} size={48} />
                </div>
                
                <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                        <span className="px-3 py-1 rounded-md bg-orange-50 border border-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
                            {series.category}
                        </span>
                        <span className="text-gray-300 text-sm">|</span>
                        <span className="flex items-center text-gray-500 text-sm font-medium">
                            <span className={`w-2 h-2 rounded-full mr-2 ${
                                series.level === 'Beginner' ? 'bg-green-400' : 
                                series.level === 'Intermediate' ? 'bg-blue-400' : 'bg-purple-400'
                            }`}></span>
                            {series.level === 'Beginner' ? 'Cơ bản' : series.level === 'Intermediate' ? 'Trung bình' : 'Nâng cao'}
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">{series.title}</h1>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">{series.description}</p>
                </div>
            </div>
        </div>
      </div>

      {/* Syllabus List */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
                Danh mục bài viết 
            </h2>
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600 font-medium shadow-sm">
                Tổng: {series.lessons.length} bài
            </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {series.lessons.map((lesson, index) => (
                <div 
                    key={lesson.id}
                    onClick={() => onLessonSelect(lesson.id)}
                    className="group bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-lg hover:shadow-orange-100/50 hover:border-orange-200 transition-all duration-300 cursor-pointer flex items-center justify-between relative overflow-hidden"
                >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="flex items-center space-x-4 pl-2">
                        {/* Number Badge */}
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-50 border border-slate-100 text-slate-400 flex items-center justify-center font-bold text-sm group-hover:bg-gradient-to-br group-hover:from-yellow-400 group-hover:to-orange-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-inner group-hover:shadow-md">
                            {index + 1}
                        </div>
                        
                        <div>
                            <h3 className="font-semibold text-gray-800 text-lg group-hover:text-orange-700 transition-colors line-clamp-1">
                                {lesson.title}
                            </h3>
                            <div className="flex items-center mt-1.5 text-xs font-medium text-gray-400 group-hover:text-gray-500">
                                <Clock size={12} className="mr-1.5" /> 
                                {lesson.duration} đọc
                            </div>
                        </div>
                    </div>

                    {/* Play/Read Icon */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-orange-200 group-hover:text-orange-500 group-hover:bg-orange-50 transition-all duration-300">
                        <PlayCircle size={28} className="transform group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} fill="currentColor" fillOpacity={0.1} />
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};