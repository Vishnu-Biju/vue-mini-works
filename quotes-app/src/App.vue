<script setup>
import { ref } from 'vue'
import QuoteDisplay from './components/QuoteDisplay.vue'

const quotes = [
  "Be yourself; everyone else is already taken.",
  "The purpose of our lives is to be happy.",
  "Dream big. Start small. Act now.",
  "You become what you believe."
]

const index = ref(0)

function nextQuote() {
  index.value = (index.value + 1) % quotes.length
}
</script>

<template>
  <div class="app-shell">
    <main class="card">
      <h1 class="title">Quotes</h1>
      <quote-display :text="quotes[index]" />

      <div class="controls">
        <button class="btn" @click="nextQuote">Next Quote</button>
      </div>
    </main>
  </div>
</template>

<style scoped>

.app-shell {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #f0f4ff 0%, #e9f1ff 50%, #f7fbff 100%);
  padding: 32px;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  color: #102a43;
  width: 600px;
}

.card {
  width: 100%;
  max-width: 720px;
  background: white;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(16,42,67,0.12);
  border: 1px solid rgba(16,42,67,0.06);
  display: flex;
  flex-direction: column;
  gap: 18px;
  align-items: center;
}


.title {
  margin: 0;
  font-size: 20px;
  letter-spacing: 0.4px;
  color: #0b2540;
}


.controls {
  margin-top: 8px;
  width: 100%;
  display: flex;
  justify-content: center;
}

.btn {
  background: linear-gradient(90deg,#3b82f6,#60a5fa);
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(59,130,246,0.18);
  transition: transform .12s ease, box-shadow .12s ease;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(59,130,246,0.18); }
.btn:active { transform: translateY(0px); }


.foot {
  display: block;
  margin-top: 14px;
  text-align: center;
  color: #475569;
  font-size: 13px;
}
@media (max-width: 480px) {
  .card { padding: 18px; }
  .title { font-size: 18px; }
  .btn { padding: 10px 14px; }
}
</style>
