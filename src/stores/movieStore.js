import { defineStore } from "pinia"

export const useMovieStore = defineStore("movie", {
  state() {
    return {
      // 收藏电影数组
      collectMovie: []
    }
  },
  actions: {
    // 添加收藏（去重）
    addCollect(movie) {
      const exist = this.collectMovie.some(v => v.id === movie.id)
      if (!exist) this.collectMovie.push(movie)
    },
    // 删除收藏
    delCollect(id) {
      this.collectMovie = this.collectMovie.filter(v => v.id !== id)
    }
  }
})