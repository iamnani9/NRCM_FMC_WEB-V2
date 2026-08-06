import type { ProductionStatus } from '../types';

export interface ProductionStatusConfig {
  id: ProductionStatus;
  label: string;
  badge: string;
  icon: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  borderClass: string;
  description: string;
  ctaText: string;
  progressPercent: number;
}

export const PRODUCTION_STATUS_CONFIGS: Record<ProductionStatus, ProductionStatusConfig> = {
  concept: {
    id: 'concept',
    label: 'Concept Development',
    badge: '💡 CONCEPT DEVELOPMENT',
    icon: '💡',
    color: '#A855F7', // Purple
    badgeBg: 'bg-purple-500/15',
    badgeText: 'text-purple-400',
    borderClass: 'border-purple-500/30',
    description: 'Initial story idea, treatment, and logline are actively being developed.',
    ctaText: 'Coming Soon',
    progressPercent: 15
  },
  script: {
    id: 'script',
    label: 'Script Development',
    badge: '📝 SCRIPT DEVELOPMENT',
    icon: '📝',
    color: '#6366F1', // Indigo
    badgeBg: 'bg-indigo-500/15',
    badgeText: 'text-indigo-400',
    borderClass: 'border-indigo-500/30',
    description: 'Story and screenplay are currently being written & refined by FMC writers.',
    ctaText: 'Development Updates',
    progressPercent: 30
  },
  pre_production: {
    id: 'pre_production',
    label: 'Pre-Production',
    badge: '🎬 PRE-PRODUCTION',
    icon: '🎬',
    color: '#3B82F6', // Blue
    badgeBg: 'bg-blue-500/15',
    badgeText: 'text-blue-400',
    borderClass: 'border-blue-500/30',
    description: 'Casting, location tech scouts, storyboarding, budgeting, and planning are underway.',
    ctaText: 'In Preparation',
    progressPercent: 45
  },
  filming: {
    id: 'filming',
    label: 'Production / Filming',
    badge: '🎥 PRODUCTION / FILMING',
    icon: '🎥',
    color: '#EF4444', // Red
    badgeBg: 'bg-red-500/15',
    badgeText: 'text-red-400',
    borderClass: 'border-red-500/30',
    description: 'Principal photography is currently live on location with FMC camera crew.',
    ctaText: 'Production Journal',
    progressPercent: 60
  },
  post_production: {
    id: 'post_production',
    label: 'Post-Production',
    badge: '✂️ POST-PRODUCTION',
    icon: '✂️',
    color: '#F59E0B', // Amber
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-400',
    borderClass: 'border-amber-500/30',
    description: 'Picture assembly, color grading, VFX compositing, and editing are underway.',
    ctaText: 'Post-Production Status',
    progressPercent: 75
  },
  sound_score: {
    id: 'sound_score',
    label: 'Sound Design & Score',
    badge: '🔊 SOUND & SCORE',
    icon: '🔊',
    color: '#14B8A6', // Teal
    badgeBg: 'bg-teal-500/15',
    badgeText: 'text-teal-400',
    borderClass: 'border-teal-500/30',
    description: 'Original soundtrack recording, Foley, sound effects, and Dolby mixing in progress.',
    ctaText: 'Sound Design Notes',
    progressPercent: 85
  },
  festival: {
    id: 'festival',
    label: 'Festival Circuit',
    badge: '🏆 FESTIVAL CIRCUIT',
    icon: '🏆',
    color: '#EC4899', // Pink
    badgeBg: 'bg-pink-500/15',
    badgeText: 'text-pink-400',
    borderClass: 'border-pink-500/30',
    description: 'Submitted and screening at film festivals & regional youth cine galas.',
    ctaText: 'Festival Screenings',
    progressPercent: 92
  },
  released: {
    id: 'released',
    label: 'Released / Available Now',
    badge: '🍿 RELEASED',
    icon: '🍿',
    color: '#10B981', // Emerald
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-400',
    borderClass: 'border-emerald-500/30',
    description: 'Fully released and available for student streaming in native 4K.',
    ctaText: 'Watch Film Now',
    progressPercent: 100
  },
  archived: {
    id: 'archived',
    label: 'Archived',
    badge: '📁 ARCHIVED',
    icon: '📁',
    color: '#6B7280', // Gray
    badgeBg: 'bg-gray-500/15',
    badgeText: 'text-gray-400',
    borderClass: 'border-gray-500/30',
    description: 'Completed FMC classic preserved in NRCM digital archives.',
    ctaText: 'View Archives',
    progressPercent: 100
  }
};

export const getProductionStatusConfig = (status?: ProductionStatus): ProductionStatusConfig => {
  if (!status || !PRODUCTION_STATUS_CONFIGS[status]) {
    return PRODUCTION_STATUS_CONFIGS.released;
  }
  return PRODUCTION_STATUS_CONFIGS[status];
};
