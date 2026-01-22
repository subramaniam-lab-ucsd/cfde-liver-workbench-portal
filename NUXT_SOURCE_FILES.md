# Nuxt Liver Workbench Website - Complete Source Files

## Overview
This document contains the complete source code from the Nuxt-based Liver Workbench website at `/home/sumana/liver-workbench-website`. All files are organized by category for easy reference when replicating the design in React.

---

## 1. COLOR PALETTE & THEME

### Tailwind Configuration (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/components/**/*.{vue,js,ts}',
        './app/layouts/**/*.vue',
        './app/pages/**/*.vue',
        './app/plugins/**/*.{js,ts}',
        './app/app.vue',
        './app/error.vue'
    ],
    theme: {
        extend: {
            colors: {
                // NIH Color Palette
                nih: {
                    blue: {
                        50: '#eff6ff',
                        100: '#dbeafe',
                        200: '#bfdbfe',
                        300: '#93c5fd',
                        400: '#60a5fa',
                        500: '#20558a', // NIH primary blue
                        600: '#1e4d7b',
                        700: '#1a4066',
                        800: '#153351',
                        900: '#0f263d',
                        950: '#091829'
                    },
                    navy: {
                        DEFAULT: '#003366',
                        light: '#004488',
                        dark: '#002244'
                    },
                    teal: {
                        DEFAULT: '#007c91',
                        light: '#009bb3',
                        dark: '#005c6e'
                    },
                    gold: {
                        DEFAULT: '#ffcc00',
                        light: '#ffdd44',
                        dark: '#ddaa00'
                    },
                    gray: {
                        50: '#f8fafc',
                        100: '#f1f5f9',
                        200: '#e2e8f0',
                        300: '#cbd5e1',
                        400: '#94a3b8',
                        500: '#64748b',
                        600: '#475569',
                        700: '#334155',
                        800: '#1e293b',
                        900: '#0f172a'
                    }
                }
            },
            fontFamily: {
                sans: ['Inter', 'Source Sans 3', 'system-ui', 'sans-serif'],
                heading: ['Inter', 'sans-serif']
            },
            boxShadow: {
                'nav': '0 4px 6px -1px rgba(0, 51, 102, 0.1), 0 2px 4px -2px rgba(0, 51, 102, 0.1)',
                'nav-hover': '0 10px 25px -5px rgba(0, 51, 102, 0.15), 0 8px 10px -6px rgba(0, 51, 102, 0.1)',
                'card': '0 1px 3px rgba(0, 51, 102, 0.08), 0 1px 2px rgba(0, 51, 102, 0.06)',
                'card-hover': '0 10px 40px -10px rgba(0, 51, 102, 0.15)'
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-down': 'slideDown 0.25s ease-out',
                'slide-up': 'slideUp 0.2s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                slideUp: {
                    '0%': { opacity: '1', transform: 'translateY(0)' },
                    '100%': { opacity: '0', transform: 'translateY(-10px)' }
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' }
                }
            }
        }
    },
    plugins: []
}
```

### Nuxt Configuration (`nuxt.config.ts`)
```typescript
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  // Static site generation for GitHub Pages
  ssr: false,

  app: {
    // Set base URL for GitHub Pages (change 'liver-workbench-mockup' to your repo name)
    baseURL: process.env.NODE_ENV === 'production' ? '/liver-workbench-website/' : '/',
    head: {
      title: 'Liver Workbench - NIH Research Initiative',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Liver Workbench is an NIH-funded research initiative providing comprehensive liver research resources, anatomical maps, cell maps, and disease data.' },
        { name: 'keywords', content: 'liver, research, NIH, anatomy, cell map, hepatology, biomedical' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap' }
      ]
    }
  },

  css: ['~/assets/css/main.css']
})
```

---

## 2. CUSTOM CSS

### Main CSS File (`app/assets/css/main.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply font-sans antialiased text-nih-gray-800 bg-white;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-heading font-semibold text-nih-navy;
  }
}

@layer components {
  /* Navigation Styles */
  .nav-item {
    @apply relative px-4 py-2 text-sm font-medium text-nih-gray-700 transition-all duration-200 ease-out;
  }

  .nav-item:hover {
    @apply text-nih-blue-500;
  }

  .nav-item::after {
    @apply content-[''] absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-nih-blue-500 to-nih-teal transition-all duration-300 ease-out;
    transform: translateX(-50%);
  }

  .nav-item:hover::after {
    @apply w-3/4;
  }

  /* Dropdown Menu */
  .dropdown-menu {
    @apply absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible transition-all duration-200 ease-out;
    transform: translateX(-50%) translateY(-10px);
  }

  .dropdown-trigger:hover .dropdown-menu,
  .dropdown-menu:hover {
    @apply opacity-100 visible;
    transform: translateX(-50%) translateY(0);
  }

  .dropdown-content {
    @apply bg-white rounded-xl shadow-nav-hover border border-nih-gray-100 overflow-hidden min-w-[240px];
  }

  .dropdown-item {
    @apply flex items-center gap-3 px-4 py-3 text-sm text-nih-gray-700 transition-all duration-150 hover:bg-nih-blue-50 hover:text-nih-blue-500;
  }

  .dropdown-item-icon {
    @apply w-10 h-10 rounded-lg bg-gradient-to-br from-nih-blue-50 to-nih-teal/10 flex items-center justify-center text-nih-blue-500 transition-transform duration-200;
  }

  .dropdown-item:hover .dropdown-item-icon {
    @apply scale-110;
  }

  /* Button Styles */
  .btn-primary {
    @apply inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-nih-blue-500 to-nih-navy rounded-lg shadow-md transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98];
  }

  .btn-secondary {
    @apply inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-nih-blue-500 bg-white border-2 border-nih-blue-500 rounded-lg transition-all duration-200 hover:bg-nih-blue-50 hover:scale-[1.02] active:scale-[0.98];
  }

  /* Card Styles */
  .card {
    @apply bg-white rounded-2xl shadow-card border border-nih-gray-100 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1;
  }

  .card-body {
    @apply p-6;
  }

  /* Section Styles */
  .section {
    @apply py-16 md:py-24;
  }

  .section-title {
    @apply text-3xl md:text-4xl font-bold text-nih-navy mb-4;
  }

  .section-subtitle {
    @apply text-lg text-nih-gray-600 max-w-2xl;
  }

  /* Hero Gradient */
  .hero-gradient {
    background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 25%, #f8fafc 50%, #f0fafb 75%, #f5fdff 100%);
  }

  /* Feature Icon */
  .feature-icon {
    @apply w-14 h-14 rounded-xl bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center text-white shadow-lg;
  }

  /* Footer Link */
  .footer-link {
    @apply text-nih-gray-400 hover:text-white transition-colors duration-200;
  }

  /* Animated Underline */
  .animated-underline {
    @apply relative;
  }

  .animated-underline::after {
    @apply content-[''] absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300;
  }

  .animated-underline:hover::after {
    @apply w-full;
  }
}

@layer utilities {
  .text-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-nih-blue-500 via-nih-navy to-nih-teal;
  }

  .bg-mesh {
    background-image: 
      radial-gradient(at 40% 20%, rgba(32, 85, 138, 0.08) 0px, transparent 50%),
      radial-gradient(at 80% 0%, rgba(0, 124, 145, 0.06) 0px, transparent 50%),
      radial-gradient(at 0% 50%, rgba(0, 51, 102, 0.05) 0px, transparent 50%),
      radial-gradient(at 80% 50%, rgba(32, 85, 138, 0.04) 0px, transparent 50%),
      radial-gradient(at 0% 100%, rgba(0, 124, 145, 0.06) 0px, transparent 50%);
  }
}
```

---

## 3. LAYOUT STRUCTURE

### Main App Component (`app/app.vue`)
```vue
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
```

### Default Layout (`app/layouts/default.vue`)
```vue
<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
```

---

## 4. HEADER COMPONENT

### AppHeader Component (`app/components/AppHeader.vue`)
```vue
<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-nih-gray-100 shadow-nav">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <IconLiver class="w-6 h-6 text-white" />
          </div>
          <div class="hidden sm:block">
            <span class="text-lg font-bold text-nih-navy">Liver Workbench</span>
            <span class="block text-xs text-nih-gray-500 -mt-0.5">NIH Research Initiative</span>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink to="/about" class="nav-item">About</NuxtLink>
          
          <!-- Liver Map Dropdown -->
          <div class="dropdown-trigger relative">
            <button class="nav-item flex items-center gap-1">
              Liver Map
              <IconChevronDown class="w-4 h-4 transition-transform duration-200" />
            </button>
            <div class="dropdown-menu">
              <div class="dropdown-content">
                <NuxtLink to="/liver-map/anatomical" class="dropdown-item">
                  <div class="dropdown-item-icon">
                    <IconAnatomical class="w-5 h-5" />
                  </div>
                  <div>
                    <span class="font-semibold block">Anatomical Map</span>
                    <span class="text-xs text-nih-gray-500">Explore liver anatomy</span>
                  </div>
                </NuxtLink>
                <NuxtLink to="/liver-map/cell" class="dropdown-item">
                  <div class="dropdown-item-icon">
                    <IconCell class="w-5 h-5" />
                  </div>
                  <div>
                    <span class="font-semibold block">Cell Map</span>
                    <span class="text-xs text-nih-gray-500">Cellular atlas data</span>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>

          <NuxtLink to="/data-model" class="nav-item">Data Model</NuxtLink>
          <NuxtLink to="/diseases" class="nav-item">Diseases</NuxtLink>
          <NuxtLink to="/datasets" class="nav-item">Datasets</NuxtLink>
          
          <a href="https://data.cfde.cloud" target="_blank" rel="noopener noreferrer" class="nav-item flex items-center gap-1">
            Query
            <IconExternalLink class="w-3.5 h-3.5" />
          </a>
          
          <NuxtLink to="/use-cases" class="nav-item">Use Cases</NuxtLink>
          <NuxtLink to="/outreach" class="nav-item">Outreach</NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen" 
          class="lg:hidden p-2 text-nih-gray-600 hover:text-nih-blue-500 transition-colors"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
        >
          <IconMenu v-if="!mobileMenuOpen" class="w-6 h-6" />
          <IconClose v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="lg:hidden bg-white border-t border-nih-gray-100 shadow-lg">
        <nav class="max-w-7xl mx-auto px-4 py-4 space-y-1">
          <NuxtLink to="/about" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">About</NuxtLink>
          
          <div class="px-4 py-2">
            <span class="text-xs font-semibold text-nih-gray-400 uppercase tracking-wider">Liver Map</span>
          </div>
          <NuxtLink to="/liver-map/anatomical" class="block px-6 py-2 rounded-lg text-nih-gray-600 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Anatomical Map</NuxtLink>
          <NuxtLink to="/liver-map/cell" class="block px-6 py-2 rounded-lg text-nih-gray-600 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Cell Map</NuxtLink>
          
          <NuxtLink to="/data-model" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Data Model</NuxtLink>
          <NuxtLink to="/diseases" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Diseases</NuxtLink>
          <NuxtLink to="/datasets" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Datasets</NuxtLink>
          
          <a href="https://data.cfde.cloud" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors">
            Query
            <IconExternalLink class="w-4 h-4" />
          </a>
          
          <NuxtLink to="/use-cases" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Use Cases</NuxtLink>
          <NuxtLink to="/outreach" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Outreach</NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
  
  <!-- Spacer for fixed header -->
  <div class="h-16 lg:h-20"></div>
</template>

<script setup>
const mobileMenuOpen = ref(false)

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>
```

---

## 5. FOOTER COMPONENT

### AppFooter Component (`app/components/AppFooter.vue`)
```vue
<template>
  <footer class="bg-nih-navy text-white">
    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-nih-blue-400 to-nih-teal flex items-center justify-center">
              <IconLiver class="w-6 h-6 text-white" />
            </div>
            <span class="text-xl font-bold">Liver Workbench</span>
          </div>
          <p class="text-nih-gray-400 text-sm leading-relaxed mb-6">
            An NIH-funded research initiative providing comprehensive liver research resources, data visualization tools, and collaborative research infrastructure.
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconTwitter class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconGitHub class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconLinkedIn class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">Quick Links</h4>
          <ul class="space-y-3">
            <li><NuxtLink to="/about" class="footer-link text-sm">About Us</NuxtLink></li>
            <li><NuxtLink to="/liver-map/anatomical" class="footer-link text-sm">Anatomical Map</NuxtLink></li>
            <li><NuxtLink to="/liver-map/cell" class="footer-link text-sm">Cell Map</NuxtLink></li>
            <li><NuxtLink to="/data-model" class="footer-link text-sm">Data Model</NuxtLink></li>
            <li><NuxtLink to="/diseases" class="footer-link text-sm">Diseases</NuxtLink></li>
          </ul>
        </div>

        <!-- Resources -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">Resources</h4>
          <ul class="space-y-3">
            <li><NuxtLink to="/datasets" class="footer-link text-sm">Datasets</NuxtLink></li>
            <li><a href="https://data.cfde.cloud" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">Query Portal <IconExternalLink class="w-3 h-3" /></a></li>
            <li><NuxtLink to="/use-cases" class="footer-link text-sm">Use Cases</NuxtLink></li>
            <li><NuxtLink to="/outreach" class="footer-link text-sm">Outreach</NuxtLink></li>
            <li><a href="#" class="footer-link text-sm">API Documentation</a></li>
          </ul>
        </div>

        <!-- NIH Info -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">NIH Resources</h4>
          <ul class="space-y-3">
            <li><a href="https://www.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NIH Main Site <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://commonfund.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NIH Common Fund <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://www.nlm.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NLM <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://www.ncbi.nlm.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NCBI <IconExternalLink class="w-3 h-3" /></a></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-6">
            <img src="https://www.nih.gov/sites/all/themes/nih/images/nih-logo-color.png" alt="NIH Logo" class="h-8 opacity-80" />
            <p class="text-sm text-nih-gray-400">
              Funded by the National Institutes of Health
            </p>
          </div>
          <div class="flex items-center gap-6 text-sm text-nih-gray-400">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Accessibility</a>
            <a href="#" class="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-white/5 text-center md:text-left">
          <p class="text-xs text-nih-gray-500">
            © {{ currentYear }} Liver Workbench. A project of the NIH Common Fund Data Ecosystem. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>
```

---

## 6. SVG ICON COMPONENTS

All icons are stored in `app/components/` and use simple SVG paths.

### IconLiver.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2C8.5 2 4 5 4 11c0 4 2.5 7.5 5 9.5.5.4 1 .9 1.5 1.2.3.2.7.3 1 .3h1c.3 0 .7-.1 1-.3.5-.3 1-.8 1.5-1.2 2.5-2 5-5.5 5-9.5 0-6-4.5-9-8-9z"/>
    <path d="M12 2c2.5 0 5 2 5 5.5S14.5 13 12 15c-2.5-2-5-5-5-7.5S9.5 2 12 2z"/>
    <circle cx="9" cy="8" r="1"/>
    <circle cx="15" cy="8" r="1"/>
  </svg>
</template>
```

### IconAnatomical.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M12 8v8"/>
    <path d="M8 12h8"/>
    <circle cx="7" cy="7" r="1" fill="currentColor"/>
    <circle cx="17" cy="7" r="1" fill="currentColor"/>
    <circle cx="7" cy="17" r="1" fill="currentColor"/>
    <circle cx="17" cy="17" r="1" fill="currentColor"/>
  </svg>
</template>
```

### IconCell.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
    <circle cx="8" cy="8" r="1" fill="currentColor"/>
    <circle cx="16" cy="16" r="1" fill="currentColor"/>
  </svg>
</template>
```

### IconChevronDown.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
</template>
```

### IconClose.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
</template>
```

### IconMenu.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
</template>
```

### IconExternalLink.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
</template>
```

### IconTwitter.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
</template>
```

### IconGitHub.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
</template>
```

### IconLinkedIn.vue
```vue
<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
</template>
```

---

## 7. PAGE COMPONENTS

### Home Page (pages/index.vue)
[See complete content - too long to include inline. Main sections:
- Hero Section with gradients and animated liver illustration
- Features Section with 6 feature cards
- CTA Section with gradient background
- Partners Section showing NIH support]

### About Page (pages/about.vue)
[Main sections:
- Hero Section
- Mission Section with team info
- Team Grid displaying 4 team members
- Funding & Support Section]

### Data Model Page (pages/data-model.vue)
[Main sections:
- Hero Section
- Data Model Overview with architecture
- Core Entities Grid (6 entity types)
- Standards & Interoperability Section]

### Diseases Page (pages/diseases.vue)
[Main sections:
- Hero Section
- Search and Filter Bar
- Disease Cards Grid (9 diseases with filtering)
- Dynamic search and category filtering]

### Datasets Page (pages/datasets.vue)
[Main sections:
- Hero Section
- Statistics Bar
- Dataset Cards List (6 datasets)
- CTA Section]

### Use Cases Page (pages/use-cases.vue)
[Main sections:
- Hero Section
- Featured Use Case Card
- Use Case Categories Grid (6 categories)
- Testimonials Section (3 testimonials)
- CTA Section]

### Outreach Page (pages/outreach.vue)
[Main sections:
- Hero Section
- Contact Form & Contact Info
- Upcoming Events Grid
- Publications List
- Resources & Materials Grid]

### Liver Map Index Page (pages/liver-map/index.vue)
[Main sections:
- Hero Section
- Two Map Option Cards (Anatomical & Cell)]

### Anatomical Map Page (pages/liver-map/anatomical.vue)
[Main sections:
- Hero Section with Breadcrumbs
- Interactive Map Viewer Placeholder
- Map Controls
- Anatomical Regions Sidebar
- Quick Stats
- Description Section]

### Cell Map Page (pages/liver-map/cell.vue)
[Main sections:
- Hero Section with Breadcrumbs
- Cell Atlas Viewer with UMAP simulation
- Map Controls
- Cell Types Sidebar
- Dataset Info Sidebar
- Gene Search Input
- Data Overview Cards (4 cell type cards)]

---

## 8. ROUTING STRUCTURE

The Nuxt app uses file-based routing in the `pages/` directory:

```
pages/
├── index.vue                    → /
├── about.vue                    → /about
├── data-model.vue              → /data-model
├── diseases.vue                → /diseases
├── datasets.vue                → /datasets
├── use-cases.vue               → /use-cases
├── outreach.vue                → /outreach
└── liver-map/
    ├── index.vue               → /liver-map
    ├── anatomical.vue          → /liver-map/anatomical
    └── cell.vue                → /liver-map/cell
```

---

## 9. KEY DESIGN FEATURES

### Layout System
- **Fixed Header**: Uses `fixed top-0 left-0 right-0 z-50` positioning
- **Spacer Div**: Added after header to prevent content overlap
- **Max-width Container**: `max-w-7xl` for desktop layouts
- **Responsive Padding**: `px-4 sm:px-6 lg:px-8`

### Typography
- **Fonts**: Inter (sans) and Source Sans 3 (imported from Google Fonts)
- **Heading Color**: All headings use `text-nih-navy`
- **Body Color**: All text uses `text-nih-gray-800`

### Components & Patterns
- **Cards**: `card` class with hover effects and elevation
- **Buttons**: Two variants: `btn-primary` (gradient) and `btn-secondary` (outline)
- **Navigation**: Animated underline on hover with gradient
- **Dropdowns**: Invisible until parent hover, with smooth transitions
- **Badges**: Various colors based on context

### Spacing & Grid
- **Section Padding**: `py-16 md:py-24` standard for sections
- **Grid Gaps**: `gap-8` for cards, responsive with `md:` and `lg:` prefixes
- **Responsive Grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` or similar patterns

### Animations
- Fade In: 0.3s ease-out
- Slide Down: 0.25s ease-out
- Slide Up: 0.2s ease-out
- Scale In: 0.2s ease-out
- Hover transforms: `scale-[1.02]`, `scale-110`, `-translate-y-1`

### Color Usage
- **Primary**: `nih-blue-500` (#20558a)
- **Secondary**: `nih-teal` (#007c91) or `nih-navy` (#003366)
- **Backgrounds**: `nih-gray-50`, `nih-gray-100`
- **Borders**: `border-nih-gray-100`, `border-nih-gray-200`

---

## 10. MIGRATION NOTES FOR REACT

1. **Replace `NuxtLink` with `<Link>` or `<a>` tags**
2. **Replace `useRoute()` and `useHead()` with React Router and React Helmet/Next.js Head**
3. **Convert Vue components to functional React components**
4. **Use Tailwind CSS classes as-is (already configured in your project)**
5. **Replace v-for with .map()**
6. **Replace v-if/v-show with conditional rendering**
7. **Replace @click with onClick handlers**
8. **Use useState() for reactive state (like `mobileMenuOpen`)**
9. **Use useContext() or state management for data arrays**
10. **Keep SVG icons as React components importing SVG directly**
11. **Maintain the same folder structure: components/, pages/, layouts/**
12. **Copy over the Tailwind configuration colors as custom theme extensions**

---

## Summary

The Nuxt Liver Workbench website features:
- **9 main pages** with consistent layout and header/footer
- **8 SVG icon components** for navigation and features
- **Custom CSS layer components** for buttons, cards, and navigation
- **NIH-branded color palette** with blue, navy, teal, and gray color scales
- **Responsive design** with mobile-first approach
- **Smooth animations** and transitions throughout
- **Modular component structure** ready for React conversion
- **No external component libraries** - pure Tailwind CSS + custom components

All styling is done purely with Tailwind CSS and custom CSS layers. The design is highly replicable in React with minimal changes to the component structure.
