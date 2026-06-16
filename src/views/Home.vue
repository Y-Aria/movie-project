<template>
  <div class="home">
    <h1>电影推荐网站</h1>
    <!-- 自定义轮播组件 -->
    <Carousel :list="carouselList" />

    <!-- 插槽组件演示slot -->
    <MovieSlotBox title="今日推荐专区">
      <!-- 插槽内部自定义内容 -->
      <p>点击下方卡片快速加入收藏！</p>
      <div class="flex-box">
        <MovieCard v-for="m in hot" :key="m.id" :movie="m"  />
      </div>
    </MovieSlotBox>
  </div>
</template>

<script setup>
import Carousel from "../components/Carousel.vue"
import MovieSlotBox from "../components/MovieSlotBox.vue"
import MovieCard from "../components/MovieCard.vue"
// 必须正确导入movieAll
import { carouselList, movieAll } from "../mock/movieData"
import { useMovieStore } from "../stores/movieStore"

const store = useMovieStore()
// 推荐专区筛选热门电影，必须是 category: "popular"
const hot = movieAll.filter(v => v.category === "popular")

</script>

<style scoped>
.flex-box {
  display: flex;
  gap: 15px;
  margin-top: 10px;
}
</style>