<template>
  <div class="list-page">
    <h2>热门电影</h2>
    <div class="card-container">
      <MovieCard v-for="m in hotList" :key="m.id" :movie="m" @add="addMovie" />
    </div>
  </div>
</template>

<script setup>
import MovieCard from "../../components/MovieCard.vue"
import { movieAll } from "../../mock/movieData"
import { useMovieStore } from "../../stores/movieStore"

const store = useMovieStore()
// 筛选热门电影
const hotList = movieAll.filter(v => v.category === "popular")
// 接收子组件emit，调用pinia添加收藏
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