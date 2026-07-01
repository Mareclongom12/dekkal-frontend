<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Connexion</h1>
      <p class="text-gray-500 mb-6">Connectez-vous à votre compte Dëkkal</p>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
              placeholder="vous@exemple.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
          <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
              placeholder="••••••••"
          />
        </div>

        <button
            type="submit"
            class="w-full py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition"
        >
          Se connecter
        </button>
      </form>

      <p v-if="message" class="mt-4 text-sm text-red-600 text-center">{{ message }}</p>

      <p class="mt-6 text-center text-sm text-gray-500">
        Pas encore de compte ?
        <router-link to="/register" class="text-orange-600 font-medium hover:underline">S'inscrire</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ email: '', password: '' })
const message = ref('')

async function handleLogin() {
  try {
    await auth.login(form.value)
    router.push('/dashboard')
  } catch (e) {
    message.value = 'Identifiants incorrects'
  }
}
</script>