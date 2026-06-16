<template>
  <div class="list-page">
    <h2>即将上映</h2>
    <div class="card-container">
      <MovieCard v-for="m in soonList" :key="m.id" :movie="m" @add="addMovie" />
    </div>
  </div>
</template>

<script setup>
import MovieCard from "../../components/MovieCard.vue"
import { movieAll } from "../../mock/movieData"
import { useMovieStore } from "../../stores/movieStore"

const store = useMovieStore()
// 筛选即将上映电影
const soonList = movieAll.filter(v => v.category === "coming-soon")
// 收藏方法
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