<template>
  <div class="min-h-screen bg-gray-50 px-4 py-10">
    <div class="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Créer un événement</h1>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Titre</label>
          <input v-model="form.titre" type="text" required
                 class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                 placeholder="Titre de l'événement" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea v-model="form.description" rows="4"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                    placeholder="Description de l'événement"></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select v-model="form.categorie_id" required
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition">
            <option value="">Choisir une catégorie</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.libelle }}</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Date début</label>
            <input v-model="form.date_debut" type="datetime-local" required
                   class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Date fin</label>
            <input v-model="form.date_fin" type="datetime-local" required
                   class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Lieu</label>
          <input v-model="form.lieu" type="text" required
                 class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                 placeholder="Lieu de l'événement" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Capacité</label>
            <input v-model="form.capacite" type="number" min="1" required
                   class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Prix billet (FCFA)</label>
            <input v-model="form.prix_billet" type="number" min="0" required
                   class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" />
          </div>
        </div>

        <p v-if="message" class="text-sm text-red-600">{{ message }}</p>

        <button type="submit"
                class="w-full py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition">
          Créer l'événement
        </button>
      </form>
    </div>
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
  titre: '', description: '', categorie_id: '',
  date_debut: '', date_fin: '', lieu: '',
  capacite: '', prix_billet: 0,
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