<template>
  <div>
    <h1>Tableau de bord</h1>
    <p>Bienvenue, {{ auth.user?.name }} !</p>
    <p>Rôle : {{ auth.user?.role }}</p>
    <button @click="handleLogout">Se déconnecter</button>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth.ts'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await auth.logout()
  router.push('/login')
}
</script>