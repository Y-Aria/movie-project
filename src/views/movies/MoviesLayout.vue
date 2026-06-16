<template>
  <div class="movie-layout">
    <!-- 二级分类导航 -->
    <div class="sub-nav">
      <RouterLink to="/movies/popular">热门电影</RouterLink>
      <RouterLink to="/movies/now-playing">正在热映</RouterLink>
      <RouterLink to="/movies/coming-soon">即将上映</RouterLink>
    </div>
    <!-- 二级路由出口 -->
    <RouterView />
  </div>
</template>

<style scoped>
.sub-nav {
  display: flex;
  gap: 30px;
  padding: 15px;
  background: #f5f5f5;
  margin-bottom: 20px;
}
</style>