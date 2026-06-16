// 全部模拟电影数据
import m1 from '../assets/m1.jpg'
import m2 from '../assets/m2.jpg'
import m3 from '../assets/m3.jpg'
import m4 from '../assets/m4.jpg'
export const movieAll = [
  {
    id: 1,
    title: "我，许可",
    img:m1,

    score: 8.9,
    category: "popular",
    desc: "关于女性自我、母女关系与人生选择的故事，当“许可”成为枷锁，她们用自己的方式找回生活的主动权。",
    actor: "文淇，秦海璐，白客，李雪琴"
  },
  {
    id: 2,
    title: "乱世佳人",
    img: m2,
    score: 9.3,
    category: "now-playing",
    desc: "无论当下怎样，总会成为过去，每天都是新的开始",
    actor: "费雯.丽，克拉克.盖博"
  },
  {
    id: 3,
    title: "黑天鹅",
    img: m3,
    score: 8.6,
    category: "coming-soon",
    desc: "别被天性所束缚，勇敢冲破它，解放自己",
    actor: "娜塔莉·波特曼，米拉·库尼斯，文森特·卡塞尔"
  },
  {
    id: 4,
    title: "海蒂和爷爷",
    img: m4,
    score: 9.3,
    category: "popular",
    desc: "做什么事能让你开心，就继续去做",
    actor: "阿努克斯特芬，布鲁诺冈茨，昆林艾格匹，安娜申茨"
  }
]

// 首页轮播专用热门电影
export const carouselList = movieAll.filter(item => item.category === "popular")
const hot = movieAll.filter(v => v.category === "popular")
console.log("首页推荐电影数组：", hot)