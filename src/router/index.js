
//index.js
import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import SignUp from '@/components/SignUp.vue'
import Profile from '@/components/Profile.vue'
import Admin from '@/components/Admin.vue'
import Products from '@/components/Products.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Orders from '@/components/Orders.vue'
import Navbar from '@/components/Navbar.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: Home,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignUp,
    },    
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
    },
    {
      path: '/admin',
      name: 'admin',
      component: Admin,
    },
     {
      path: '/products',
      name: 'products',
      component: Products,
    },
     {
      path: '/product-details',
      name: 'product-details',
      component: ProductDetails,
    },
       {
      path: '/orders',
      name: 'orders',
      component: Orders,
    },
     {
      path: '/navbar',
      name: 'navbar',
      component: Navbar,
    },
    ],
})

export default router







