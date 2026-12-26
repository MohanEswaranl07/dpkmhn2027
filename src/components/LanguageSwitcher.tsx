import { Globe } from 'lucide-react';
import type { Translations } from '../locales/en';

interface LanguageSwitcherProps {
  t: Translations;
  onToggle: () => void;
}

export function LanguageSwitcher({ t, onToggle }: LanguageSwitcherProps) {
  return (
    <button
      type="button"
      className="floating-pill"
      onClick={onToggle}
      aria-label={t.meta.switchAria}
    >
      <Globe size={14} aria-hidden="true" />
      <span>{t.meta.switchTo}</span>
    </button>
  );
}
