<template>
  <div class="list-page">
    <h2>正在热映</h2>
    <div class="card-container">
      <MovieCard v-for="m in playList" :key="m.id" :movie="m" @add="addMovie" />
    </div>
  </div>
</template>

<script setup>
import MovieCard from "../../components/MovieCard.vue"
import { movieAll } from "../../mock/movieData"
import { useMovieStore } from "../../stores/movieStore"

const store = useMovieStore()
// 筛选正在热映分类电影
const playList = movieAll.filter(v => v.category === "now-playing")
// 加入收藏函数
const addMovie = (movie) => {
  store.addCollect(movie)
}
</script>

<style scoped>
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>