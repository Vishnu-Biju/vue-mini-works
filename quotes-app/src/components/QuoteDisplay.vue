<script setup>
const props = defineProps({
  text: {
    type: String,
    required: true
  }
})
</script>

<template>
  <figure class="quote-wrap" aria-live="polite">
    <svg class="mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17C2 14.5 4.5 17 7.83 17H9v5h4v-7.5A3.5 3.5 0 0 0 9.5 11H7.17z"/>
    </svg>

    <blockquote class="quote">{{ text }}</blockquote>
  </figure>
</template>

<style scoped>
.quote-wrap {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px 12px;
  background: linear-gradient(180deg, rgba(59,130,246,0.04), rgba(59,130,246,0.02));
  border-radius: 10px;
  border: 1px solid rgba(16,42,67,0.04);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
  min-height: 110px;
  position: relative;
  text-align: center;
}

.mark {
  position: absolute;
  left: 16px;
  top: 12px;
  width: 28px;
  height: 28px;
  fill: rgba(11,37,64,0.08);
}

.quote {
  margin: 0;
  padding: 6px 34px;
  font-size: 18px;
  line-height: 1.45;
  color: #052237;
  max-width: 56rem;
  word-break: break-word;
}
.quote {
  transition: opacity .22s ease, transform .22s ease;
}
</style>

