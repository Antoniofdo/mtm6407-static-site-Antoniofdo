<template>
  <article class="feature-card">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <a :href="link">Read more →</a>
  </article>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  link: String
})
</script>
