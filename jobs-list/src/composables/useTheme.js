import { ref, watch } from 'vue'

const isDark = ref(false)

// Initialize theme from localStorage or system preference
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    // Check system preference
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  updateTheme()
}

// Update the document class and localStorage
const updateTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Toggle theme
const toggleTheme = () => {
  isDark.value = !isDark.value
  updateTheme()
}

export function useTheme() {
  // Initialize on first use
  if (typeof window !== 'undefined' && !document.documentElement.classList.contains('dark') && !document.documentElement.classList.contains('light')) {
    initTheme()
  }

  // Watch for system theme changes
  if (typeof window !== 'undefined') {
    watch(() => window.matchMedia('(prefers-color-scheme: dark)').matches, (newValue) => {
      if (!localStorage.getItem('theme')) {
        isDark.value = newValue
        updateTheme()
      }
    })
  }

  return {
    isDark,
    toggleTheme,
    initTheme
  }
}
