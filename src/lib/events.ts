export const CHAPTER_EVENT = 'eh:chapter';

export type ChapterEventDetail = {
  activeIndex: number;
  id: string;
  label: string;
  /** Progreso (0-1) dentro del capítulo activo. */
  progress: number;
  /** Progreso (0-1) de la página completa. */
  totalProgress: number;
};
