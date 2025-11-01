import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GlassBadge, GlassCard } from '@/components/liquid-glass';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Upload,
  Search,
  X,
  CheckSquare,
  Star,
  FolderOpen,
  BarChart3,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LiquidGlassVaultHeaderProps {
  experienceName: string;
  experienceDescription: string;
  resourceCount: number;
  featuredCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  isSearching: boolean;
  activeView: 'featured' | 'all' | 'analytics';
  onViewChange: (view: 'featured' | 'all' | 'analytics') => void;
  canUpload: boolean;
  onUploadClick: () => void;
  selectionMode: boolean;
  onToggleSelection: () => void;
}

export function LiquidGlassVaultHeader({
  experienceName,
  experienceDescription,
  resourceCount,
  featuredCount,
  searchQuery,
  onSearchChange,
  onClearSearch,
  isSearching,
  activeView,
  onViewChange,
  canUpload,
  onUploadClick,
  selectionMode,
  onToggleSelection,
}: LiquidGlassVaultHeaderProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Aurora Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F7FAFF] via-[#EEF3FF] to-[#F7FAFF] -z-10" />

      {/* Glass Header Container */}
      <div className="relative border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Title Section - Glass Card */}
          <GlassCard className="mb-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/40">
                    <Sparkles className="w-6 h-6 text-blue-600" />
                  </div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 bg-clip-text text-transparent">
                    {experienceName}
                  </h1>
                </div>
                <p className="text-glass-text-secondary mb-4 max-w-2xl leading-relaxed">
                  {experienceDescription}
                </p>
                <div className="flex items-center gap-3">
                  <GlassBadge variant="default">
                    {resourceCount} Resources
                  </GlassBadge>
                  {featuredCount > 0 && (
                    <GlassBadge variant="warning">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {featuredCount} Featured
                    </GlassBadge>
                  )}
                </div>
              </div>

              {/* Admin Actions */}
              {canUpload && (
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={onToggleSelection}
                    className={cn(
                      'glass-button transition-all',
                      selectionMode && 'glass-button-primary'
                    )}
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    {selectionMode ? 'Cancel' : 'Select'}
                  </button>
                  <button
                    onClick={onUploadClick}
                    className="glass-button glass-button-primary shadow-lg hover:shadow-xl"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Resource
                  </button>
                </div>
              )}
            </div>
          </GlassCard>

          {/* Search Bar - Glass Input */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-glass-text-secondary z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search resources by title, description, or tags..."
                className="glass-input pl-12 pr-12 py-4 text-base w-full"
              />
              {isSearching && (
                <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-glass-text-secondary animate-spin" />
              )}
              {searchQuery && !isSearching && (
                <button
                  onClick={onClearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-glass-text-secondary hover:text-glass-text-primary transition-colors p-1 rounded-lg hover:bg-white/20"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* View Tabs - Enhanced with Glass */}
          <div className="relative">
            <Tabs
              value={activeView}
              onValueChange={(value) => onViewChange(value as any)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid backdrop-blur-md bg-white/40 border border-white/60 shadow-sm">
                <TabsTrigger
                  value="featured"
                  className="gap-2 data-[state=active]:bg-white/80 data-[state=active]:shadow-md transition-all"
                >
                  <Star className="w-4 h-4" />
                  Featured
                </TabsTrigger>
                <TabsTrigger
                  value="all"
                  className="gap-2 data-[state=active]:bg-white/80 data-[state=active]:shadow-md transition-all"
                >
                  <FolderOpen className="w-4 h-4" />
                  All Resources
                </TabsTrigger>
                {canUpload && (
                  <TabsTrigger
                    value="analytics"
                    className="gap-2 data-[state=active]:bg-white/80 data-[state=active]:shadow-md transition-all"
                  >
                    <BarChart3 className="w-4 h-4" />
                    Analytics
                  </TabsTrigger>
                )}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
