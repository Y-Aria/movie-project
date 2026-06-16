<template>
  <div class="card">
    <!-- 点击海报跳转详情页 -->
    <img 
  :src="movie.img"
  @click="$router.push(`/movies/${movie.id}`)"
/>
    <h4>{{ movie.title }}</h4>
    <p>评分：{{ movie.score }}</p>
    <!-- 点击执行切换收藏状态 -->
    <button @click="toggleCollect">
      {{ isCollected ? "已收藏" : "加入收藏" }}
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useMovieStore } from "../stores/movieStore"

const props = defineProps(["movie"])
const store = useMovieStore()

// 判断是否已收藏
const isCollected = computed(() => {
  return store.collectMovie.some(item => item.id === props.movie.id)
})

// 切换收藏：存在就删除，不存在就添加
const toggleCollect = () => {
  if (isCollected.value) {
    store.delCollect(props.movie.id)
  } else {
    store.addCollect(props.movie)
  }
}
</script>

<style scoped>
.card {
  width: 180px;
  border: 1px solid #eee;
  padding: 10px;
  border-radius: 6px;
}
img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  cursor: pointer;
}
button {
  margin-top: 8px;
  padding: 4px 10px;
  cursor: pointer;
}
/* 已收藏按钮换个颜色区分 */
button:active {
  background: #eee;
}
</style>