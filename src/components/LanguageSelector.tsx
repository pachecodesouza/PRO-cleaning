'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { Button } from '@/components/ui/button'
import { Languages } from 'lucide-react'

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  const languages = [
    { code: 'en' as const, label: 'English', flag: '🇺🇸' },
    { code: 'pt' as const, label: 'Português', flag: '🇧🇷' },
    { code: 'es' as const, label: 'Español', flag: '🇪🇸' },
  ]

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="flex items-center gap-2 bg-white rounded-lg shadow-lg p-2">
        <Languages className="w-4 h-4 text-gray-600" />
        {languages.map((lang) => (
          <Button
            key={lang.code}
            variant={language === lang.code ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setLanguage(lang.code)}
            className="text-sm"
          >
            <span className="mr-1">{lang.flag}</span>
            {lang.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
