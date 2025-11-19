<script>
export default {
  props: [
    "title",
    "company",
    "location",
    "salary",
    "type",
    "description",
    "requirements",
    "posted",
    "featured",
    "id",
  ],
  methods: {
    formatDate(dateString) {
      const options = { year: "numeric", month: "short", day: "numeric" };
      return new Date(dateString).toLocaleDateString(undefined, options);
    },
  },
};
</script>

<template>
  <div
    class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 mb-4"
  >
    <div class="flex justify-between items-start mb-4">
      <div class="flex-1">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-1">{{ title }}</h3>
        <p class="text-gray-600 dark:text-gray-300 text-lg">{{ company }}</p>
      </div>
      <div
        v-if="featured"
        class="bg-primary text-white px-2 py-1 rounded-full text-xs font-medium"
      >
        Featured
      </div>
    </div>

    <div class="flex items-center gap-4 mb-4 text-gray-600 dark:text-gray-300">
      <div class="flex items-center gap-1">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
            clip-rule="evenodd"
          />
        </svg>
        {{ location }}
      </div>
      <div class="flex items-center gap-1">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 2L3 7v11a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V7l-7-5z"
            clip-rule="evenodd"
          />
        </svg>
        {{ type }}
      </div>
    </div>

    <p class="text-2xl font-bold text-primary mb-4">{{ salary }}</p>


    <p class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">{{ description }}</p>

    <div class="mb-4">
      <div class="flex flex-wrap gap-2">
        <span
          v-for="req in requirements"
          :key="req"
          class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm"
        >
          {{ req }}
        </span>
      </div>
    </div>

    <div class="flex justify-between items-center">
      <span class="text-gray-500 dark:text-gray-400 text-sm">Posted {{ formatDate(posted) }}</span>
      <button
        @click="$router.push(`/apply/${id}`)"
        class="inline-block bg-primary hover:bg-secondary text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
      >
        Apply Now
      </button>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
