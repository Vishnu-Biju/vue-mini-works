<template>
  <div class="fact-card">
    <p>{{ fact }}</p>
  </div>
</template>

<script setup>
defineProps({
  fact: {
    type: String,
    required: true
  }
});
</script>

<style scoped>
.fact-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #e9ecef;
  width:700px;
  text-align: center;
}

.fact-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.fact-card p {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
  font-weight: 400;
}
</style>
