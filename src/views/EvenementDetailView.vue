<template>
  <div class="min-h-screen bg-gray-50 px-4 py-10">
    <div class="max-w-3xl mx-auto">
      <router-link to="/evenements" class="text-orange-600 font-medium hover:underline">
        ← Retour aux événements
      </router-link>

      <p v-if="store.loading" class="mt-8 text-gray-500">Chargement...</p>

      <div v-if="store.evenement" class="mt-6 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <div class="h-48 bg-gradient-to-br from-orange-400 to-amber-500"></div>

        <div class="p-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ store.evenement.titre }}</h1>

          <div class="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
            <span>📍 {{ store.evenement.lieu }}</span>
            <span>📅 {{ formatDate(store.evenement.date_debut) }}</span>
            <span>👥 {{ store.evenement.capacite }} places</span>
            <span v-if="store.evenement.categorie">🏷️ {{ store.evenement.categorie.libelle }}</span>
          </div>

          <p class="text-gray-700 leading-relaxed mb-8">{{ store.evenement.description }}</p>

          <div class="flex items-center justify-between border-t pt-6">
            <span class="text-3xl font-bold text-orange-600">
              {{ store.evenement.prix_billet == 0 ? 'Gratuit' : store.evenement.prix_billet + ' FCFA' }}
            </span>

            <button
                v-if="auth.isAuthenticated()"
                @click="acheterBillet"
                class="px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
            >
              Acheter un billet
            </button>
            <router-link v-else to="/login">
              <button class="px-8 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition">
                Se connecter pour acheter
              </button>
            </router-link>
          </div>

          <p v-if="message" class="mt-4 text-sm font-medium text-green-600">{{ message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useEvenementStore } from '../stores/evenement'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const route = useRoute()
const store = useEvenementStore()
const auth = useAuthStore()
const message = ref('')

onMounted(() => {
  store.fetchEvenement(route.params.id)
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

async function acheterBillet() {
  try {
    await api.post('/billets', {
      evenement_id: store.evenement.id,
      type_billet: 'standard'
    })
    message.value = '✅ Billet acheté avec succès ! Vérifiez votre tableau de bord.'
  } catch (e) {
    message.value = '❌ Erreur lors de l\'achat du billet.'
  }
}
</script>