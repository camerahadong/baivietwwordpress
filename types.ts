
export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g., "10 min"
  isCompleted?: boolean;
  contentHtml?: string; // HTML content from WordPress
}

export interface Series {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
  iconName: string; // For Lucide icons
  lastUpdated: string; // Date string for the latest update
}

export interface ViewState {
  currentView: 'home' | 'series_detail' | 'lesson_detail';
  activeSeriesId: string | null;
  activeLessonId: string | null;
}
