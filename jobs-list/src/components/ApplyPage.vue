<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <!-- Header -->
      <div class="bg-vue-primary text-white px-6 py-4">
        <div class="flex items-center">
          <button @click="$router.back()" class="mr-4 text-white hover:text-vue-secondary">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <div>
            <h1 class="text-xl font-semibold">Apply for Job</h1>
            <p class="text-vue-secondary text-sm">{{ job.title }} • {{ job.company }}</p>
          </div>
        </div>
      </div>

      <!-- Form -->
      <div class="p-6">
        <div class="mb-6">
          <h2 class="text-lg font-medium text-gray-900 dark:text-white dark:text-white mb-2">{{ job.title }}</h2>
          <div class="flex items-center gap-4 text-gray-600 dark:text-gray-300 dark:text-gray-300 text-sm">
            <span>{{ job.company }}</span>
            <span>{{ job.location }}</span>
            <span>{{ job.salary }}</span>
          </div>
        </div>

        <form @submit.prevent="submitApplication" class="space-y-4">
          <div>
            <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="fullName"
              v-model="form.fullName"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vue-primary focus:border-vue-primary"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vue-primary focus:border-vue-primary"
              placeholder="Enter your email address"
            />
          </div>

          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              v-model="form.phone"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vue-primary focus:border-vue-primary"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label for="experience" class="block text-sm font-medium text-gray-700 mb-1">
              Years of Experience
            </label>
            <select
              id="experience"
              v-model="form.experience"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select experience level</option>
              <option value="0-1">0-1 year</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>

          <div>
            <label for="coverLetter" class="block text-sm font-medium text-gray-700 mb-1">
              Cover Letter
            </label>
            <textarea
              id="coverLetter"
              v-model="form.coverLetter"
              rows="4"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Tell us why you're interested in this position..."
            ></textarea>
          </div>

          <div>
            <label for="resume" class="block text-sm font-medium text-gray-700 mb-1">
              Resume/CV *
            </label>
            <input
              type="file"
              id="resume"
              ref="resumeFile"
              accept=".pdf,.doc,.docx"
              required
              @change="handleFileChange"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p class="mt-1 text-xs text-gray-500">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
          </div>

          <div class="pt-4">
            <button
              type="submit"
              :disabled="submitting"
              class="w-full bg-primary text-white rounded-lg py-3 font-medium hover:bg-vue-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {{ submitting ? 'Submitting...' : 'Submit Application' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { jobs } from '../assets/jobs.js'

export default {
  name: 'ApplyPage',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const jobId = parseInt(route.params.id)
    const job = jobs.find(j => j.id === jobId)

    if (!job) {
      router.push('/')
      return
    }

    const form = ref({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      coverLetter: '',
      resume: null
    })

    const submitting = ref(false)
    const resumeFile = ref(null)

    const handleFileChange = (event) => {
      const file = event.target.files[0]
      form.value.resume = file
    }

    const submitApplication = async () => {
      submitting.value = true

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Create application data
        const applicationData = {
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          ...form.value
        }

        console.log('Submitting application:', applicationData)

        alert('Application submitted successfully!')
        router.push('/')
      } catch (error) {
        console.error('Error submitting application:', error)
        alert('Failed to submit application. Please try again.')
      } finally {
        submitting.value = false
      }
    }

    return {
      job,
      form,
      submitting,
      resumeFile,
      handleFileChange,
      submitApplication
    }
  }
}
</script>
