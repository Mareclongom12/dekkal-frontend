<template>
  <div class="min-h-screen bg-gray-50 px-4 py-10">
    <div class="max-w-6xl mx-auto">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Événements</h1>
          <p class="text-gray-500 mt-1">Découvrez les événements près de chez vous</p>
        </div>
        <router-link
            v-if="auth.user?.role === 'organisateur'"
            to="/evenements/creer"
            class="px-5 py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition"
        >
          + Créer un événement
        </router-link>
      </div>

      <p v-if="store.loading" class="text-gray-500">Chargement...</p>

      <div v-if="store.evenements.length === 0 && !store.loading" class="text-center py-20">
        <p class="text-gray-400 text-lg">Aucun événement disponible pour le moment.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
            v-for="ev in store.evenements"
            :key="ev.id"
            @click="$router.push(`/evenements/${ev.id}`)"
            class="bg-white rounded-2xl shadow-sm hover:shadow-lg transition cursor-pointer overflow-hidden border border-gray-100"
        >
          <div class="h-32 bg-gradient-to-br from-orange-400 to-amber-500"></div>
          <div class="p-5">
            <h2 class="text-lg font-bold text-gray-900 mb-2">{{ ev.titre }}</h2>
            <p class="text-sm text-gray-500 mb-1">📍 {{ ev.lieu }}</p>
            <p class="text-sm text-gray-500 mb-1">📅 {{ formatDate(ev.date_debut) }}</p>
            <p class="text-sm text-gray-500 mb-3">👥 {{ ev.capacite }} places</p>
            <div class="flex justify-between items-center">
              <span class="font-bold text-orange-600">
                {{ ev.prix_billet == 0 ? 'Gratuit' : ev.prix_billet + ' FCFA' }}
              </span>
              <span
                  class="text-xs px-3 py-1 rounded-full font-medium"
                  :class="ev.statut === 'publie' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'"
              >
                {{ ev.statut }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useEvenementStore } from '../stores/evenement'
import { useAuthStore } from '../stores/auth'

const store = useEvenementStore()
const auth = useAuthStore()

onMounted(() => {
  store.fetchEvenements()
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}
</script>