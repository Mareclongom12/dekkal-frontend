<template>
  <div style="padding: 2rem;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
      <h1>Événements</h1>
      <router-link v-if="auth.user?.role === 'organisateur'" to="/evenements/creer">
        <button>+ Créer un événement</button>
      </router-link>
    </div>

    <p v-if="store.loading">Chargement...</p>
    <p v-if="store.error">{{ store.error }}</p>

    <div v-if="store.evenements.length === 0 && !store.loading">
      <p>Aucun événement disponible pour le moment.</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
      <div
          v-for="ev in store.evenements"
          :key="ev.id"
          style="border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; cursor: pointer;"
          @click="$router.push(`/evenements/${ev.id}`)"
      >
        <h2 style="margin: 0 0 0.5rem;">{{ ev.titre }}</h2>
        <p style="color: #666; margin: 0 0 0.5rem;">📍 {{ ev.lieu }}</p>
        <p style="color: #666; margin: 0 0 0.5rem;">📅 {{ formatDate(ev.date_debut) }}</p>
        <p style="color: #666; margin: 0 0 1rem;">👥 {{ ev.capacite }} places</p>
        <p style="font-weight: bold; color: #2563eb;">
          {{ ev.prix_billet == 0 ? 'Gratuit' : ev.prix_billet + ' FCFA' }}
        </p>
        <span
            :style="{
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            background: ev.statut === 'publie' ? '#dcfce7' : '#f3f4f6',
            color: ev.statut === 'publie' ? '#16a34a' : '#6b7280'
          }"
        >
          {{ ev.statut }}
        </span>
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