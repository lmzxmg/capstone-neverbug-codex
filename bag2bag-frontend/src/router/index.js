import { createRouter, createWebHistory } from 'vue-router'

// 页面组件
const Home = () => import('../pages/Home.vue')
const Profile = () => import('../pages/Profile.vue')
const Upload = () => import('../pages/Upload.vue')  // 新增的 Upload 页面

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/profile', name: 'profile', component: Profile },
    { path: '/upload', name: 'upload', component: Upload },  // 添加 upload 路由
  ],
  scrollBehavior: () => ({ top: 0 }),
})

