import { createRouter, createWebHistory } from "vue-router"
// 导入页面组件
import Home from "../views/Home.vue"
import About from "../views/About.vue"
import User from "../views/User.vue"
import MoviesLayout from "../views/movies/MoviesLayout.vue"
import Popular from "../views/movies/Popular.vue"
import NowPlaying from "../views/movies/NowPlaying.vue"
import ComingSoon from "../views/movies/ComingSoon.vue"
import MovieDetail from "../views/movies/MovieDetail.vue"

const routes = [
  // 默认跳转首页
  { path: "/", redirect: "/home" },
  // 一级路由
  { path: "/home", component: Home },
  {
    path: "/movies",
    component: MoviesLayout,
    // 嵌套二级路由
    children: [
      { path: "", redirect: "popular" },
      { path: "popular", component: Popular },
      { path: "now-playing", component: NowPlaying },
      { path: "coming-soon", component: ComingSoon },
      { path: ":id", component: MovieDetail }
    ]
  },
  { path: "/user", component: User },
  { path: "/about", component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router