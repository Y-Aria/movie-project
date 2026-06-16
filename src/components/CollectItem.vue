<template>
  <div class="collect-card">
    <img :src="movie.img" @click="$router.push(`/movies/${movie.id}`)" />
    <h4>{{ movie.title }}</h4>
    <button @click="$emit('remove', movie.id)">移除收藏</button>
  </div>
</template>
<script setup>
defineProps(["movie"])
defineEmits(["remove"])
</script>
<style scoped>
.collect-card {
  width: 160px;
  border: 1px solid #ccc;
  padding: 8px;
}
img {
  width: 100%;
  height: 220px;
}
</style>