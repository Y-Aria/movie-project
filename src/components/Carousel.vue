<template>
  <div class="carousel">
    <div v-for="item in list" :key="item.id" class="slide" @click="$router.push(`/movies/${item.id}`)">
      <img :src="item.img" />
      <p>{{ item.title }}</p>
    </div>
  </div>
</template>
<script setup>
defineProps(["list"])
</script>
<style scoped>
.carousel {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}
.slide img {
  width: 300px;
  height: 400px;
}
</style>