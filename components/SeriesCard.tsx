import React from 'react';
import { Series } from '../types';
import { DynamicIcon } from './Icons';
import { Clock, BarChart3, ArrowRight } from 'lucide-react';

interface SeriesCardProps {
  series: Series;
  onClick: (seriesId: string) => void;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({ series, onClick }) => {
  return (
    <div 
      onClick={() => onClick(series.id)}
      className="group relative bg-white rounded-[2rem] p-8 h-full flex flex-col border border-gray-100 transition-all duration-300 hover:border-orange-100 hover:shadow-[0_20px_40px_-15px_rgba(255,165,0,0.1)] cursor-pointer overflow-hidden"
    >
      {/* Top Decoration Line - Only visible on hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

      {/* Header: Icon & Badge */}
      <div className="flex justify-between items-start mb-8">
        {/* Minimalist Premium Icon */}
        <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center bg-gray-50 border border-gray-100 transition-all duration-300 group-hover:bg-white group-hover:border-orange-200 group-hover:shadow-lg group-hover:shadow-orange-100 group-hover:-translate-y-1">
          <div className="text-slate-400 group-hover:text-orange-500 transition-colors duration-300">
            <DynamicIcon name={series.iconName} size={28} strokeWidth={1.5} />
          </div>
        </div>

        {/* Level Badge - Pill Shape */}
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
           series.level === 'Beginner' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
           series.level === 'Intermediate' ? 'bg-blue-50 text-blue-600 border-blue-100' :
           'bg-purple-50 text-purple-600 border-purple-100'
        }`}>
          {series.level === 'Beginner' ? 'Cơ bản' : series.level === 'Intermediate' ? 'Trung bình' : 'Nâng cao'}
        </span>
      </div>

      {/* Content Body */}
      <div className="mb-6 flex-grow">
        <h3 className="text-xl font-extrabold text-slate-800 mb-3 leading-snug group-hover:text-orange-600 transition-colors duration-300">
          {series.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
          {series.description}
        </p>
      </div>

      {/* Meta Info & Footer */}
      <div className="pt-6 border-t border-gray-50 flex items-center justify-between mt-auto">
        <div className="flex space-x-4 text-xs font-semibold text-gray-400">
          <div className="flex items-center group-hover:text-slate-600 transition-colors">
            <BarChart3 size={14} className="mr-1.5" />
            {series.lessons.length} Bài
          </div>
          <div className="flex items-center group-hover:text-slate-600 transition-colors">
            <Clock size={14} className="mr-1.5" />
            {series.lastUpdated}
          </div>
        </div>

        {/* Action Button */}
        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 transform group-hover:rotate-[-45deg]">
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
};