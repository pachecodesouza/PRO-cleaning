'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Sparkles, LogOut, Search, Star, Eye, Mail, AlertCircle } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { LanguageSelector } from '@/components/LanguageSelector'

interface User {
  id: string
  email: string
  user_metadata: {
    name: string
    user_type: 'client' | 'professional'
  }
}

interface Professional {
  id: string
  name: string
  location: string
  rating: number
  services: string[]
}

export default function DashboardPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data for professionals
  const mockProfessionals: Professional[] = [
    { id: '1', name: 'Maria Silva', location: 'São Paulo, SP', rating: 4.8, services: ['Residential', 'Commercial'] },
    { id: '2', name: 'John Smith', location: 'New York, NY', rating: 4.9, services: ['Residential', 'Deep Cleaning'] },
    { id: '3', name: 'Carlos García', location: 'Madrid, Spain', rating: 4.7, services: ['Commercial', 'Office'] },
  ]

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      // Se Supabase não está configurado, não tenta fazer requisição
      if (!isSupabaseConfigured()) {
        setLoading(false)
        return
      }

      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error) {
        console.error('Error checking user:', error)
        router.push('/auth/login')
        return
      }

      if (!user) {
        router.push('/auth/login')
        return
      }
      
      setUser(user as User)
    } catch (error) {
      console.error('Error checking user:', error)
      // Não redireciona se for erro de rede
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut()
    }
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Se Supabase não está configurado, mostra dashboard demo
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <LanguageSelector />
        
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {t.dashboard.welcome}, Demo User!
                  </h1>
                  <p className="text-sm text-gray-600">{t.dashboard.subtitle}</p>
                </div>
              </div>
              <Button
                onClick={() => router.push('/')}
                variant="outline"
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t.dashboard.logout}
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Alert className="mb-6 border-orange-200 bg-orange-50">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Demo Mode:</strong> Connect your Supabase account in Project Settings → Integrations to enable full functionality.
            </AlertDescription>
          </Alert>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  {t.dashboard.client.title}
                </CardTitle>
                <CardDescription>
                  {t.dashboard.client.searchPlaceholder}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="text"
                  placeholder={t.dashboard.client.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mb-6"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockProfessionals.map((prof) => (
                    <Card key={prof.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{prof.name}</CardTitle>
                        <CardDescription>{prof.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold">{prof.rating}</span>
                            <span className="text-sm text-gray-600">
                              {t.dashboard.client.rating}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {prof.services.map((service) => (
                              <span
                                key={service}
                                className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            {t.dashboard.client.contact}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  const isClient = user?.user_metadata?.user_type === 'client'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <LanguageSelector />
      
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {t.dashboard.welcome}, {user?.user_metadata?.name}!
                </h1>
                <p className="text-sm text-gray-600">{t.dashboard.subtitle}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              {t.dashboard.logout}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isClient ? (
          // Client Dashboard
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  {t.dashboard.client.title}
                </CardTitle>
                <CardDescription>
                  {t.dashboard.client.searchPlaceholder}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="text"
                  placeholder={t.dashboard.client.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mb-6"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockProfessionals.map((prof) => (
                    <Card key={prof.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{prof.name}</CardTitle>
                        <CardDescription>{prof.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold">{prof.rating}</span>
                            <span className="text-sm text-gray-600">
                              {t.dashboard.client.rating}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {prof.services.map((service) => (
                              <span
                                key={service}
                                className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            {t.dashboard.client.contact}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          // Professional Dashboard
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {t.dashboard.professional.stats.views}
                  </CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,234</div>
                  <p className="text-xs text-muted-foreground">
                    +20% from last month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {t.dashboard.professional.stats.contacts}
                  </CardTitle>
                  <Mail className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">89</div>
                  <p className="text-xs text-muted-foreground">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {t.dashboard.professional.stats.rating}
                  </CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8</div>
                  <p className="text-xs text-muted-foreground">
                    Based on 156 reviews
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>{t.dashboard.professional.title}</CardTitle>
                <CardDescription>
                  Manage your professional profile and services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold">{user?.user_metadata?.name}</h3>
                      <p className="text-sm text-gray-600">{user?.email}</p>
                    </div>
                    <Button variant="outline">
                      {t.dashboard.professional.editProfile}
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Services Offered</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                          Residential Cleaning
                        </span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                          Deep Cleaning
                        </span>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Availability</h4>
                      <p className="text-sm text-gray-600">
                        Monday - Friday: 8:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
