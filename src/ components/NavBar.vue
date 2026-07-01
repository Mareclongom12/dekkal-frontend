<template>
  <nav class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
    <router-link to="/" class="text-xl font-bold text-orange-600">Dëkkal</router-link>
    <div class="flex items-center gap-4">
      <router-link to="/evenements" class="text-gray-600 hover:text-orange-600 font-medium transition">
        Événements
      </router-link>
      <template v-if="auth.isAuthenticated()">
        <router-link to="/dashboard" class="text-gray-600 hover:text-orange-600 font-medium transition">
          Mon compte
        </router-link>
      </template>
      <template v-else>
        <router-link to="/login" class="text-gray-600 hover:text-orange-600 font-medium transition">
          Connexion
        </router-link>
        <router-link to="/register" class="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition">
          S'inscrire
        </router-link>
      </template>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>