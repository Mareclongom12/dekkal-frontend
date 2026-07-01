<template>
  <div class="min-h-screen bg-gray-50 px-4 py-10">
    <div class="max-w-4xl mx-auto space-y-6">

      <!-- Profil -->
      <div class="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-2xl font-bold text-orange-600">
            {{ auth.user?.name?.charAt(0) }}
          </div>
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ auth.user?.name }}</h1>
            <p class="text-gray-500 text-sm">{{ auth.user?.email }}</p>
            <span class="inline-block mt-1 px-3 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700 capitalize">
              {{ auth.user?.role }}
            </span>
          </div>
        </div>

        <div class="border-t pt-6 flex flex-wrap gap-3">
          <router-link to="/evenements"
                       class="px-5 py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition">
            Voir les événements
          </router-link>
          <router-link
              v-if="auth.user?.role === 'organisateur'"
              to="/evenements/creer"
              class="px-5 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
            + Créer un événement
          </router-link>
          <button @click="handleLogout"
                  class="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition">
            Se déconnecter
          </button>
        </div>
      </div>

      <!-- Mes billets -->
      <div class="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <h2 class="text-xl font-bold text-gray-900 mb-6">Mes billets</h2>

        <p v-if="loading" class="text-gray-500">Chargement...</p>

        <div v-if="!loading && billets.length === 0" class="text-center py-8">
          <p class="text-gray-400">Vous n'avez pas encore de billets.</p>
          <router-link to="/evenements" class="text-orange-600 font-medium hover:underline mt-2 inline-block">
            Découvrir les événements →
          </router-link>
        </div>

        <div class="space-y-4">
          <div
              v-for="billet in billets"
              :key="billet.id"
              class="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition"
          >
            <div>
              <p class="font-semibold text-gray-900">{{ billet.evenement?.titre }}</p>
              <p class="text-sm text-gray-500">📍 {{ billet.evenement?.lieu }}</p>
              <p class="text-sm text-gray-500">🎟️ {{ billet.type_billet }} — {{ billet.prix }} FCFA</p>
            </div>
            <span
                class="text-xs px-3 py-1 rounded-full font-medium"
                :class="{
                'bg-green-100 text-green-700': billet.statut === 'confirme',
                'bg-yellow-100 text-yellow-700': billet.statut === 'en_attente',
                'bg-blue-100 text-blue-700': billet.statut === 'paye',
                'bg-gray-100 text-gray-600': billet.statut === 'utilise',
                'bg-red-100 text-red-600': billet.statut === 'annule',
              }"
            >
              {{ billet.statut }}
            </span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import api from '../services/api'

const auth = useAuthStore()
const router = useRouter()
const billets = ref([])
const loading = ref(true)

onMounted(async () => {
  await auth.fetchUser()
  try {
    const response = await api.get('/billets')
    billets.value = response.data
  } catch (e) {
    billets.value = []
  } finally {
    loading.value = false
  }
})

async function handleLogout() {
  await auth.logout()
  router.push('/login')
}
</script>