import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: () => import('../views/HomeView.vue'),
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('../views/LoginView.vue'),
    },
    {
        path: '/register',
        name: 'register',
        component: () => import('../views/RegisterView.vue'),
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/evenements',
        name: 'evenements',
        component: () => import('../views/EvenementsView.vue'),
    },
    {
        path: '/evenements/creer',
        name: 'evenement-creer',
        component: () => import('../views/EvenementCreerView.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/evenements/:id',
        name: 'evenement-detail',
        component: () => import('../views/EvenementDetailView.vue'),
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to) => {
    const auth = useAuthStore()
    if (to.meta.requiresAuth && !auth.isAuthenticated()) {
        return { name: 'login' }
    }
})

export default router