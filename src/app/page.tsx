'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Users } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { LanguageSelector } from '@/components/LanguageSelector'

export default function WelcomePage() {
  const router = useRouter()
  const { t } = useLanguage()

  const handleSelection = (type: 'client' | 'professional') => {
    router.push(`/auth/signup?type=${type}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <LanguageSelector />
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.welcome.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            {t.welcome.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Client Card */}
          <Card 
            className="cursor-pointer transition-all hover:shadow-2xl hover:scale-105 border-2 hover:border-blue-500"
            onClick={() => handleSelection('client')}
          >
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-10 h-10 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl">{t.welcome.client.title}</CardTitle>
              <CardDescription className="text-base">
                {t.welcome.client.subtitle}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {t.welcome.client.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600 mb-2">
                  {t.welcome.client.price}
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  {t.welcome.client.button}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Professional Card */}
          <Card 
            className="cursor-pointer transition-all hover:shadow-2xl hover:scale-105 border-2 hover:border-purple-500"
            onClick={() => handleSelection('professional')}
          >
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-purple-600" />
                </div>
              </div>
              <CardTitle className="text-2xl">{t.welcome.professional.title}</CardTitle>
              <CardDescription className="text-base">
                {t.welcome.professional.subtitle}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {t.welcome.professional.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600 mb-2">
                  {t.welcome.professional.price}
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  {t.welcome.professional.button}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            {t.welcome.alreadyAccount}{' '}
            <button
              onClick={() => router.push('/auth/login')}
              className="text-blue-600 hover:underline font-semibold"
            >
              {t.welcome.signIn}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
