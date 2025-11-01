import Link from 'next/link';
import { GlassCard, GlassBadge } from '@/components/liquid-glass';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Eye,
  ThumbsUp,
  MessageCircle,
  Bookmark,
  Star,
  FileText,
  Video,
  FileArchive,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Resource {
  id: string;
  title: string;
  description: string | null;
  type: string;
  fileUrl: string | null;
  thumbnailUrl: string | null;
  tags: string[] | null;
  viewCount: number;
  upvotes: number;
  commentCount: number;
  isFeatured: boolean;
  createdAt: Date;
}

interface LiquidGlassResourceCardProps {
  resource: Resource;
  experienceId: string;
  isSelected?: boolean;
  onSelect?: () => void;
  selectionMode?: boolean;
}

const typeIcons = {
  video: Video,
  document: FileText,
  archive: FileArchive,
  file: Download,
};

const typeColors = {
  video: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-700 border-purple-300/60',
  document: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-700 border-blue-300/60',
  archive: 'bg-gradient-to-br from-orange-500/20 to-amber-500/20 text-orange-700 border-orange-300/60',
  file: 'bg-gradient-to-br from-slate-500/20 to-gray-500/20 text-slate-700 border-slate-300/60',
};

export function LiquidGlassResourceCard({
  resource,
  experienceId,
  isSelected,
  onSelect,
  selectionMode,
}: LiquidGlassResourceCardProps) {
  const Icon = typeIcons[resource.type as keyof typeof typeIcons] || Download;
  const typeColor = typeColors[resource.type as keyof typeof typeColors] || typeColors.file;

  return (
    <Link href={`/experiences/${experienceId}/resources/${resource.id}`} className="block">
      <GlassCard
        className={cn(
          'relative transition-all duration-300',
          'hover:shadow-2xl',
          isSelected && 'ring-2 ring-blue-400 shadow-lg'
        )}
        hover
      >
        {/* Featured Badge */}
        {resource.isFeatured && (
          <div className="absolute top-3 right-3 z-10">
            <div className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white text-xs font-semibold shadow-lg flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </div>
          </div>
        )}

        {/* Selection Checkbox */}
        {selectionMode && (
          <div className="absolute top-3 left-3 z-10">
            <button
              onClick={(e) => {
                e.preventDefault();
                onSelect?.();
              }}
              className={cn(
                'w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all backdrop-blur-sm',
                isSelected
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'bg-white/60 border-white/80 hover:border-blue-400'
              )}
            >
              {isSelected && <span className="text-xs font-bold">✓</span>}
            </button>
          </div>
        )}

        {/* Header */}
        <div className="pb-3">
          <div className="flex items-start gap-3">
            {/* Type Icon */}
            <div
              className={cn(
                'p-2.5 rounded-xl border backdrop-blur-sm transition-transform hover:scale-110',
                typeColor
              )}
            >
              <Icon className="w-5 h-5" />
            </div>

            {/* Title & Description */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold line-clamp-1 text-glass-text-primary group-hover:text-blue-600 transition-colors">
                {resource.title}
              </h3>
              <p className="line-clamp-2 mt-1 text-sm text-glass-text-secondary">
                {resource.description || 'No description available'}
              </p>
            </div>
          </div>

          {/* Tags */}
          {resource.tags && resource.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {resource.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/40 backdrop-blur-sm border border-white/60 text-glass-text-primary hover:bg-white/60 transition-colors"
                >
                  {tag}
                </span>
              ))}
              {resource.tags.length > 3 && (
                <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/20 backdrop-blur-sm border border-white/40 text-glass-text-secondary">
                  +{resource.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 mt-3 border-t border-white/20 flex items-center justify-between text-sm">
          {/* Stats */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-glass-text-secondary hover:text-glass-text-primary transition-colors">
              <Eye className="w-4 h-4" />
              <span className="font-medium">{resource.viewCount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-glass-text-secondary hover:text-glass-text-primary transition-colors">
              <ThumbsUp className="w-4 h-4" />
              <span className="font-medium">{resource.upvotes}</span>
            </div>
            <div className="flex items-center gap-1.5 text-glass-text-secondary hover:text-glass-text-primary transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="font-medium">{resource.commentCount}</span>
            </div>
          </div>

          {/* Quick Action */}
          <button
            className="p-2 rounded-lg text-glass-text-secondary hover:text-blue-600 hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.preventDefault();
              // Handle quick bookmark action
            }}
            aria-label="Bookmark resource"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </GlassCard>
    </Link>
  );
}
