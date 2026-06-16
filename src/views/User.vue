<template>
  <div class="user-page">
    <h2>我的电影收藏</h2>
    <div v-if="store.collectMovie.length === 0">暂无收藏电影</div>
    <div class="collect-wrap" v-else>
      <CollectItem v-for="m in store.collectMovie" :key="m.id" :movie="m" @remove="store.delCollect" />
    </div>
  </div>
</template>

<script setup>
import { useMovieStore } from "../stores/movieStore"
import CollectItem from "../components/CollectItem.vue"
const store = useMovieStore()
</script>

<style scoped>
.collect-wrap {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}
</style>