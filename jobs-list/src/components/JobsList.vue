<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header -->
    <header class="bg-white shadow-sm dark:bg-gray-800">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div class="md:flex md:items-center md:justify-between">
          <div class="min-w-0 flex-1">
            <h1 class="text-3xl font-bold leading-tight text-gray-900 dark:text-white">Job Listings</h1>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">Find your next opportunity</p>
          </div>
          <div class="mt-4 md:mt-0 md:ml-10">
            <button
              @click="toggleTheme"
              class="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vue-primary transition-colors duration-200"
            >
              <svg v-if="isDark" class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 2a8 8 0 104.906 14.32 7.068 7.068 0 001.414-1.414A6 6 0 0110 4a6 6 0 00-1.464.197 6.91 6.91 0 01-4.08-1.992A8.002 8.002 0 0110 2z" clip-rule="evenodd"/>
              </svg>
              <svg v-else class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 2L9.924 3.003a8 8 0 11-1.848 9.97L10 14l.924-1.027a8 8 0 01.848-9.97L10 2z" clip-rule="evenodd"/>
              </svg>
              {{ isDark ? 'Light Mode' : 'Dark Mode' }}
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <!-- Search and Filters -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Search -->
          <div class="md:col-span-2">
            <label for="search" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search jobs</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/>
                </svg>
              </div>
              <input
                type="text"
                id="search"
                v-model="searchTerm"
                class="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-vue-primary focus:border-vue-primary"
                placeholder="Job title, company, or keyword"
              />
            </div>
          </div>

          <!-- Location Filter -->
          <div>
            <label for="location" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
            <select
              id="location"
              v-model="locationFilter"
              class="block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-vue-primary focus:border-vue-primary rounded-lg"
            >
              <option value="">All locations</option>
              <option value="mountain view, ca">Mountain View, CA</option>
              <option value="seattle, wa">Seattle, WA</option>
              <option value="remote">Remote</option>
              <option value="san francisco, ca">San Francisco, CA</option>
              <option value="new york, ny">New York, NY</option>
              <option value="austin, tx">Austin, TX</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading && jobs.length === 0" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-vue-primary"></div>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400 dark:text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
          </div>
          <div class="ml-3">
            <h3 class="text-sm font-medium text-red-800 dark:text-red-400">
              Error loading jobs
            </h3>
            <div class="mt-2 text-sm text-red-700 dark:text-red-300">
              {{ error }}
            </div>
          </div>
        </div>
      </div>

      <!-- No results -->
      <div v-else-if="filteredJobs.length === 0 && !loading" class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">No jobs found</h3>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search criteria.</p>
      </div>

      <!-- Job Listings -->
      <div v-else class="space-y-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            {{ filteredJobs.length }} {{ filteredJobs.length === 1 ? 'job' : 'jobs' }} found
          </h2>
        </div>

        <JobCard
          v-for="job in filteredJobs"
          :key="job.id"
          v-bind="job"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { fetchJobs } from '../assets/jobs.js'
import { useTheme } from '../composables/useTheme.js'
import JobCard from './JobCard.vue'

export default {
  name: 'JobsList',
  components: {
    JobCard
  },
  setup() {
    const { isDark, toggleTheme } = useTheme()
    const jobs = ref([])
    const loading = ref(true)
    const error = ref(null)
    const searchTerm = ref('')
    const locationFilter = ref('')

    const loadJobs = async () => {
      try {
        loading.value = true
        error.value = null
        const jobData = await fetchJobs()
        jobs.value = jobData
      } catch (err) {
        error.value = 'Failed to load jobs. Please try again.'
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    const filteredJobs = computed(() => {
      let filtered = jobs.value

      if (searchTerm.value.trim()) {
        const search = searchTerm.value.toLowerCase()
        filtered = filtered.filter(job =>
          job.title.toLowerCase().includes(search) ||
          job.company.toLowerCase().includes(search) ||
          job.description.toLowerCase().includes(search) ||
          job.requirements.some(req => req.toLowerCase().includes(search))
        )
      }

      if (locationFilter.value) {
        filtered = filtered.filter(job =>
          job.location.toLowerCase().includes(locationFilter.value.toLowerCase())
        )
      }

      return filtered
    })

    onMounted(() => {
      loadJobs()
    })

    return {
      isDark,
      toggleTheme,
      jobs,
      loading,
      error,
      searchTerm,
      locationFilter,
      filteredJobs
    }
  }
}
</script>
