import {
  BookMarked,
  BookOpen,
  Clapperboard,
  Film,
  Layers,
  Monitor,
  Radio,
  Smartphone,
  Unlock,
  Zap,
} from 'lucide-react';
import type {CategoryId} from '../data/catalog';

interface CategoryIconProps {
  categoryId: CategoryId;
  className?: string;
}

export function CategoryIcon({categoryId, className = 'w-5 h-5'}: CategoryIconProps) {
  switch (categoryId) {
    case 'movies':
      return <Film className={className} aria-hidden="true" />;
    case 'anime':
      return <Zap className={className} aria-hidden="true" />;
    case 'bd_movies':
      return <Clapperboard className={className} aria-hidden="true" />;
    case 'live_shows':
      return <Radio className={className} aria-hidden="true" />;
    case 'pc_games':
      return <Monitor className={className} aria-hidden="true" />;
    case 'mobile_games':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'books':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'manga':
      return <BookMarked className={className} aria-hidden="true" />;
    case 'comics':
      return <Layers className={className} aria-hidden="true" />;
    case 'premium_apps':
      return <Unlock className={className} aria-hidden="true" />;
  }
}
