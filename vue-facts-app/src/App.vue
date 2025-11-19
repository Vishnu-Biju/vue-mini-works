<script setup>
import { ref } from 'vue';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import FactCard from './components/FactCard.vue';


const allFacts = [
  "Vue.js was created by Evan You and released in 2014.",
  "Vue.js uses a virtual DOM for efficient rendering.",
  "Vue.js supports reactivity out of the box with a simple API.",
  "Vue 3 introduced Composition API for better code organization.",
  "Vue.js has a vibrant ecosystem with libraries like Vue Router and Pinia.",
  "Vue.js allows seamless integration with other libraries and projects.",
  "Vue.js emphasizes progressive enhancement and component-based architecture.",
  "Vue.js is known for its gentle learning curve and intuitive API.",
  "Vue 3 provides better TypeScript support compared to previous versions.",
  "Vue.js can be used for building both single-page applications and multi-page websites."
];

const facts = ref(allFacts.slice(0, 7));
const currentIndex = ref(7);

function showMoreFacts() {
  if (currentIndex.value < allFacts.length) {
    const toAdd = Math.min(3, allFacts.length - currentIndex.value);
    facts.value.push(...allFacts.slice(currentIndex.value, currentIndex.value + toAdd));
    currentIndex.value += toAdd;
  }
}
</script>

<template>
  <Header />

  <main>
    <div class="facts-container">
      <FactCard v-for="fact in facts" :fact="fact" />
      <button v-if="currentIndex < allFacts.length" @click="showMoreFacts" class="btn load-more">Load More Facts</button>
    </div>
  </main>

  <Footer />
</template>

<style scoped>
.facts-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.load-more {
  margin-top: 1rem;
}

@media (min-width: 1024px) {
  .facts-container {
    max-width: 60%;
    margin: 0 auto;
  }
}
</style>
