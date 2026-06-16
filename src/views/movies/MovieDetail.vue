<template>
  <div class="detail" v-if="info">
    <img :src="info.img" />
    <div class="text">
      <h1>{{ info.title }}</h1>
      <p>演员：{{ info.actor }}</p>
      <p>简介：{{ info.desc }}</p>
      <!-- 自定义评分组件 -->
      <StarRate />
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router"
import { movieAll } from "../../mock/movieData"
import StarRate from "../../components/StarRate.vue"

const route = useRoute()
// 获取动态路由id，匹配对应电影
const info = movieAll.find(v => v.id === Number(route.params.id))
</script>

<style scoped>
.detail {
  display: flex;
  gap: 30px;
  padding: 30px;
}
img {
  width: 350px;
}
</style>