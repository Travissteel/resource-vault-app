/**
 * Liquid Glass UI Components for Resource Vault
 * Apple-inspired translucent design system
 */

import React, { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT INTERFACES
   ═══════════════════════════════════════════════════════════════════ */

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary';
  children: ReactNode;
}

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

interface GlassNavbarProps {
  title: string;
  children?: ReactNode;
}

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════════════ */

/**
 * GlassCard - Translucent card with backdrop blur
 */
export function GlassCard({
  children,
  className = '',
  hover = true,
  onClick
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card',
        hover && 'glass-card-hover',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </div>
  );
}

/**
 * GlassButton - Button with glass effect
 */
export function GlassButton({
  variant = 'default',
  children,
  className = '',
  ...props
}: GlassButtonProps) {
  return (
    <button
      className={cn(
        'glass-button',
        variant === 'primary' && 'glass-button-primary',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * GlassInput - Input field with glass effect
 */
export function GlassInput({
  label,
  className = '',
  id,
  ...props
}: GlassInputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="glass-input-wrapper">
      {label && (
        <label htmlFor={inputId} className="glass-input-label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn('glass-input', className)}
        {...props}
      />
    </div>
  );
}

/**
 * GlassTextarea - Textarea with glass effect
 */
export function GlassTextarea({
  label,
  className = '',
  id,
  ...props
}: InputHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="glass-input-wrapper">
      {label && (
        <label htmlFor={textareaId} className="glass-input-label">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn('glass-input', className)}
        {...props}
      />
    </div>
  );
}

/**
 * GlassModal - Modal dialog with glass effect
 */
export function GlassModal({
  isOpen,
  onClose,
  children,
  title
}: GlassModalProps) {
  if (!isOpen) return null;

  return (
    <div className="glass-overlay" onClick={onClose}>
      <div
        className="glass-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <div className="glass-modal-header">
            <h2 className="glass-modal-title">{title}</h2>
            <button
              className="glass-modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        )}
        <div className="glass-modal-content">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * GlassNavbar - Sticky navigation bar with glass effect
 */
export function GlassNavbar({
  title,
  children
}: GlassNavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn('glass-navbar', scrolled && 'glass-navbar-scrolled')}>
      <div className="glass-navbar-content">
        <div className="glass-navbar-title">{title}</div>
        {children && (
          <div className="glass-navbar-actions">
            {children}
          </div>
        )}
      </div>
    </nav>
  );
}

/**
 * GlassSheet - Bottom sheet with glass effect
 */
export function GlassSheet({
  isOpen,
  onClose,
  children,
  title
}: GlassModalProps) {
  if (!isOpen) return null;

  return (
    <div className="glass-overlay" onClick={onClose}>
      <div
        className="glass-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="glass-sheet-handle" />
        {title && (
          <div className="glass-sheet-header">
            <h2 className="glass-sheet-title">{title}</h2>
          </div>
        )}
        <div className="glass-sheet-content">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * GlassToggle - Toggle switch with glass effect
 */
export function GlassToggle({
  checked,
  onChange,
  label
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}) {
  return (
    <label className="glass-toggle-wrapper">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="glass-toggle-input"
      />
      <span className="glass-toggle-slider" />
      {label && <span className="glass-toggle-label">{label}</span>}
    </label>
  );
}

/**
 * GlassBadge - Small badge with glass effect
 */
export function GlassBadge({
  children,
  variant = 'default'
}: {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error';
}) {
  return (
    <span className={cn('glass-badge', `glass-badge-${variant}`)}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════════════════════════ */

/**
 * useReducedMotion - Detect user's motion preference
 */
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
}

/**
 * useReducedTransparency - Detect user's transparency preference
 */
export function useReducedTransparency() {
  const [prefersReducedTransparency, setPrefersReducedTransparency] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-transparency: reduce)');
    setPrefersReducedTransparency(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedTransparency(e.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedTransparency;
}

/**
 * useDarkMode - Simple dark mode detection
 */
export function useDarkMode() {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setIsDark(e.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return isDark;
}
