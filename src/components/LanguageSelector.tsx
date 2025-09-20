import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Globe } from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface LanguageSelectorProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  className?: string;
}

const languages = {
  en: { name: 'English', flag: '🇺🇸' },
  es: { name: 'Español', flag: '🇪🇸' },
  fr: { name: 'Français', flag: '🇫🇷' },
  pt: { name: 'Português', flag: '🇧🇷' },
};

export default function LanguageSelector({ language, setLanguage, className }: LanguageSelectorProps) {
  return (
    <Select value={language} onValueChange={setLanguage}>
      <SelectTrigger className={`w-auto min-w-[120px] ${className}`}>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <span className="text-sm">{languages[language].flag}</span>
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        {Object.entries(languages).map(([code, lang]) => (
          <SelectItem key={code} value={code}>
            <div className="flex items-center gap-2">
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}