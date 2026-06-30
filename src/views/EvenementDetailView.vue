<template>
  <div style="padding: 2rem; max-width: 700px; margin: 0 auto;">
    <router-link to="/evenements">← Retour</router-link>

    <div v-if="store.loading" style="margin-top: 2rem;">Chargement...</div>

    <div v-if="store.evenement" style="margin-top: 2rem;">
      <h1>{{ store.evenement.titre }}</h1>
      <p style="color: #666;">📍 {{ store.evenement.lieu }}</p>
      <p style="color: #666;">📅 {{ formatDate(store.evenement.date_debut) }}</p>
      <p style="color: #666;">👥 {{ store.evenement.capacite }} places</p>
      <p style="color: #666;">🏷️ {{ store.evenement.categorie?.libelle }}</p>
      <p style="margin-top: 1rem;">{{ store.evenement.description }}</p>
      <p style="font-size: 1.5rem; font-weight: bold; color: #2563eb; margin-top: 1rem;">
        {{ store.evenement.prix_billet == 0 ? 'Gratuit' : store.evenement.prix_billet + ' FCFA' }}
      </p>

      <button
          v-if="auth.isAuthenticated()"
          @click="acheterBillet"
          style="margin-top: 1rem; padding: 10px 2rem; background: #16a34a; color: white; border: none; border-radius: 6px; cursor: pointer;"
      >
        Acheter un billet
      </button>
      <router-link v-else to="/login">
        <button style="margin-top: 1rem; padding: 10px 2rem;">Se connecter pour acheter</button>
      </router-link>

      <p v-if="message" style="margin-top: 1rem; color: green;">{{ message }}</p>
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