import { useLanguage } from '@/hooks/use-language';
import { Button } from './ui/button';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2 font-medium">
      <Globe className="w-4 h-4" />
      {language === 'en' ? 'বাংলা' : 'English'}
    </Button>
  );
}
