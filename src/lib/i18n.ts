export type Language = 'en' | 'pt' | 'es'

export const translations = {
  en: {
    // Welcome Page
    welcome: {
      title: 'Find Cleaning Professionals',
      subtitle: 'Connect with trusted cleaning professionals in your area',
      client: {
        title: "I'm a Client",
        subtitle: 'Looking for cleaning professionals',
        features: [
          'Search professionals in your area',
          'View contact information',
          'Rate and review services',
          'Save your favorites',
        ],
        price: '$9.99/month',
        button: 'Get Started',
      },
      professional: {
        title: "I'm a Professional",
        subtitle: 'Offering cleaning services',
        features: [
          'Create your public profile',
          'Receive client contacts',
          'Build your reputation',
          'Priority listing',
        ],
        price: '$19.99/month',
        button: 'Get Started',
      },
      alreadyAccount: 'Already have an account?',
      signIn: 'Sign In',
    },
    // Auth Pages
    auth: {
      signup: {
        title: 'Create Your Account',
        subtitle: 'Sign up as a',
        client: 'Client',
        professional: 'Professional',
        name: 'Full Name',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        button: 'Create Account',
        buttonLoading: 'Creating Account...',
        alreadyAccount: 'Already have an account?',
        signIn: 'Sign In',
        errors: {
          passwordMismatch: 'Passwords do not match',
          passwordLength: 'Password must be at least 6 characters',
          supabaseNotConfigured: 'Supabase is not configured. Please connect your Supabase account in Project Settings → Integrations.',
        },
      },
      login: {
        title: 'Welcome Back',
        subtitle: 'Sign in to your account',
        email: 'Email',
        password: 'Password',
        button: 'Sign In',
        buttonLoading: 'Signing In...',
        noAccount: "Don't have an account?",
        signUp: 'Sign Up',
        errors: {
          invalidCredentials: 'Invalid email or password',
          supabaseNotConfigured: 'Supabase is not configured. Please connect your Supabase account in Project Settings → Integrations.',
        },
      },
    },
    // Dashboard
    dashboard: {
      welcome: 'Welcome back',
      subtitle: 'Your dashboard',
      client: {
        title: 'Find Professionals',
        searchPlaceholder: 'Search by name or location...',
        noResults: 'No professionals found',
        contact: 'Contact',
        rating: 'Rating',
      },
      professional: {
        title: 'Your Profile',
        stats: {
          views: 'Profile Views',
          contacts: 'Contacts Received',
          rating: 'Average Rating',
        },
        editProfile: 'Edit Profile',
      },
      logout: 'Logout',
    },
  },
  pt: {
    // Welcome Page
    welcome: {
      title: 'Encontre Profissionais de Limpeza',
      subtitle: 'Conecte-se com profissionais de limpeza confiáveis na sua região',
      client: {
        title: 'Sou Cliente',
        subtitle: 'Procurando profissionais de limpeza',
        features: [
          'Busque profissionais na sua área',
          'Veja informações de contato',
          'Avalie e comente serviços',
          'Salve seus favoritos',
        ],
        price: 'R$ 49,99/mês',
        button: 'Começar',
      },
      professional: {
        title: 'Sou Profissional',
        subtitle: 'Oferecendo serviços de limpeza',
        features: [
          'Crie seu perfil público',
          'Receba contatos de clientes',
          'Construa sua reputação',
          'Listagem prioritária',
        ],
        price: 'R$ 99,99/mês',
        button: 'Começar',
      },
      alreadyAccount: 'Já tem uma conta?',
      signIn: 'Entrar',
    },
    // Auth Pages
    auth: {
      signup: {
        title: 'Crie Sua Conta',
        subtitle: 'Cadastre-se como',
        client: 'Cliente',
        professional: 'Profissional',
        name: 'Nome Completo',
        email: 'E-mail',
        password: 'Senha',
        confirmPassword: 'Confirmar Senha',
        button: 'Criar Conta',
        buttonLoading: 'Criando Conta...',
        alreadyAccount: 'Já tem uma conta?',
        signIn: 'Entrar',
        errors: {
          passwordMismatch: 'As senhas não coincidem',
          passwordLength: 'A senha deve ter pelo menos 6 caracteres',
          supabaseNotConfigured: 'Supabase não está configurado. Por favor, conecte sua conta Supabase em Configurações do Projeto → Integrações.',
        },
      },
      login: {
        title: 'Bem-vindo de Volta',
        subtitle: 'Entre na sua conta',
        email: 'E-mail',
        password: 'Senha',
        button: 'Entrar',
        buttonLoading: 'Entrando...',
        noAccount: 'Não tem uma conta?',
        signUp: 'Cadastre-se',
        errors: {
          invalidCredentials: 'E-mail ou senha inválidos',
          supabaseNotConfigured: 'Supabase não está configurado. Por favor, conecte sua conta Supabase em Configurações do Projeto → Integrações.',
        },
      },
    },
    // Dashboard
    dashboard: {
      welcome: 'Bem-vindo de volta',
      subtitle: 'Seu painel',
      client: {
        title: 'Encontrar Profissionais',
        searchPlaceholder: 'Buscar por nome ou localização...',
        noResults: 'Nenhum profissional encontrado',
        contact: 'Contatar',
        rating: 'Avaliação',
      },
      professional: {
        title: 'Seu Perfil',
        stats: {
          views: 'Visualizações do Perfil',
          contacts: 'Contatos Recebidos',
          rating: 'Avaliação Média',
        },
        editProfile: 'Editar Perfil',
      },
      logout: 'Sair',
    },
  },
  es: {
    // Welcome Page
    welcome: {
      title: 'Encuentra Profesionales de Limpieza',
      subtitle: 'Conéctate con profesionales de limpieza confiables en tu área',
      client: {
        title: 'Soy Cliente',
        subtitle: 'Buscando profesionales de limpieza',
        features: [
          'Busca profesionales en tu área',
          'Ver información de contacto',
          'Califica y comenta servicios',
          'Guarda tus favoritos',
        ],
        price: '$9.99/mes',
        button: 'Comenzar',
      },
      professional: {
        title: 'Soy Profesional',
        subtitle: 'Ofreciendo servicios de limpieza',
        features: [
          'Crea tu perfil público',
          'Recibe contactos de clientes',
          'Construye tu reputación',
          'Listado prioritario',
        ],
        price: '$19.99/mes',
        button: 'Comenzar',
      },
      alreadyAccount: '¿Ya tienes una cuenta?',
      signIn: 'Iniciar Sesión',
    },
    // Auth Pages
    auth: {
      signup: {
        title: 'Crea Tu Cuenta',
        subtitle: 'Regístrate como',
        client: 'Cliente',
        professional: 'Profesional',
        name: 'Nombre Completo',
        email: 'Correo Electrónico',
        password: 'Contraseña',
        confirmPassword: 'Confirmar Contraseña',
        button: 'Crear Cuenta',
        buttonLoading: 'Creando Cuenta...',
        alreadyAccount: '¿Ya tienes una cuenta?',
        signIn: 'Iniciar Sesión',
        errors: {
          passwordMismatch: 'Las contraseñas no coinciden',
          passwordLength: 'La contraseña debe tener al menos 6 caracteres',
          supabaseNotConfigured: 'Supabase no está configurado. Por favor, conecta tu cuenta de Supabase en Configuración del Proyecto → Integraciones.',
        },
      },
      login: {
        title: 'Bienvenido de Nuevo',
        subtitle: 'Inicia sesión en tu cuenta',
        email: 'Correo Electrónico',
        password: 'Contraseña',
        button: 'Iniciar Sesión',
        buttonLoading: 'Iniciando Sesión...',
        noAccount: '¿No tienes una cuenta?',
        signUp: 'Regístrate',
        errors: {
          invalidCredentials: 'Correo electrónico o contraseña inválidos',
          supabaseNotConfigured: 'Supabase no está configurado. Por favor, conecta tu cuenta de Supabase en Configuración del Proyecto → Integraciones.',
        },
      },
    },
    // Dashboard
    dashboard: {
      welcome: 'Bienvenido de nuevo',
      subtitle: 'Tu panel',
      client: {
        title: 'Encontrar Profesionales',
        searchPlaceholder: 'Buscar por nombre o ubicación...',
        noResults: 'No se encontraron profesionales',
        contact: 'Contactar',
        rating: 'Calificación',
      },
      professional: {
        title: 'Tu Perfil',
        stats: {
          views: 'Vistas del Perfil',
          contacts: 'Contactos Recibidos',
          rating: 'Calificación Promedio',
        },
        editProfile: 'Editar Perfil',
      },
      logout: 'Cerrar Sesión',
    },
  },
}

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en
}
