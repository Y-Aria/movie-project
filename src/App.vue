<template>
  <!-- 导航菜单 -->
  <div class="nav">
    <RouterLink to="/home" active-class="active-nav">首页</RouterLink>
  
    <RouterLink to="/movies/popular" active-class="active-nav">电影分类</RouterLink>
     <RouterLink to="/user" active-class="active-nav">用户中心</RouterLink>
    <RouterLink to="/about" active-class="active-nav">关于我们</RouterLink>
  </div>
  <!-- 路由页面出口 -->
  <RouterView />
</template>

<style>
.nav {
  display: flex;
  gap: 40px;
  padding: 20px;
  background: #222;
}
.nav a {
  color: #fff;
  text-decoration: none;
  font-size: 16px;
}
.nav a.active-nav {
  color: #ffd700; /* 金色高亮，可换成红色#f44336、白色#fff */
  font-weight: bold;
}
</style>