<template>
  <div style="padding: 2rem; max-width: 600px; margin: 0 auto;">
    <h1>Créer un événement</h1>
    <form @submit.prevent="handleSubmit">
      <div style="margin-bottom: 1rem;">
        <label>Titre</label><br>
        <input v-model="form.titre" type="text" placeholder="Titre de l'événement" required style="width: 100%; padding: 8px;"/>
      </div>
      <div style="margin-bottom: 1rem;">
        <label>Description</label><br>
        <textarea v-model="form.description" placeholder="Description" style="width: 100%; padding: 8px; height: 100px;"></textarea>
      </div>
      <div style="margin-bottom: 1rem;">
        <label>Catégorie</label><br>
        <select v-model="form.categorie_id" required style="width: 100%; padding: 8px;">
          <option value="">Choisir une catégorie</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.libelle }}</option>
        </select>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
        <div>
          <label>Date début</label><br>
          <input v-model="form.date_debut" type="datetime-local" required style="width: 100%; padding: 8px;"/>
        </div>
        <div>
          <label>Date fin</label><br>
          <input v-model="form.date_fin" type="datetime-local" required style="width: 100%; padding: 8px;"/>
        </div>
      </div>
      <div style="margin-bottom: 1rem;">
        <label>Lieu</label><br>
        <input v-model="form.lieu" type="text" placeholder="Lieu de l'événement" required style="width: 100%; padding: 8px;"/>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
        <div>
          <label>Capacité</label><br>
          <input v-model="form.capacite" type="number" min="1" required style="width: 100%; padding: 8px;"/>
        </div>
        <div>
          <label>Prix billet (FCFA)</label><br>
          <input v-model="form.prix_billet" type="number" min="0" required style="width: 100%; padding: 8px;"/>
        </div>
      </div>
      <p v-if="message" style="color: red;">{{ message }}</p>
      <button type="submit" style="padding: 10px 2rem; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer;">
        Créer l'événement
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEvenementStore } from '../stores/evenement'
import api from '../services/api'

const router = useRouter()
const store = useEvenementStore()

const categories = ref([])
const message = ref('')

const form = ref({
  titre: '',
  description: '',
  categorie_id: '',
  date_debut: '',
  date_fin: '',
  lieu: '',
  capacite: '',
  prix_billet: 0,
})

onMounted(async () => {
  const response = await api.get('/categories')
  categories.value = response.data
})

async function handleSubmit() {
  try {
    await store.creerEvenement(form.value)
    router.push('/evenements')
  } catch (e) {
    message.value = 'Erreur lors de la création'
  }
}
</script>