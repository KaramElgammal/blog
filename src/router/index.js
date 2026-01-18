import HomeView from '@/Views/HomeView.vue'
import LoginView from '@/Views/LoginView.vue'
import SignupView from '@/Views/SignupView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '@/firebase/config'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name:'login',
      path:'/login',
      component:LoginView,
      meta:{requireAuth:false} // هل لازم كون عامل login عشان ادخل الصفحه دى
    },
    {
      name:'signup',
      path:'/signup',
      component:SignupView,
      meta:{requireAuth:false} // هل لازم كون عامل login عشان ادخل الصفحه دى
    },
    {
      name:'home',
      path:'/home',
      component:HomeView,
      meta:{requireAuth:true} // هل لازم كون عامل login عشان ادخل الصفحه دى
    }
    
  ],
})

router.beforeEach((to,form,next) => {
  const user = auth.currentUser;
  if(to.meta.requireAuth && !user){
    next('/login')
  }
  else{
    next()
  }
})
export default router
