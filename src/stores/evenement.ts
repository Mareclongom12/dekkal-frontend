import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useEvenementStore = defineStore('evenement', () => {
    const evenements = ref([])
    const evenement = ref(null)
    const loading = ref(false)
    const error = ref(null)

    async function fetchEvenements() {
        loading.value = true
        try {
            const response = await api.get('/evenements')
            evenements.value = response.data
        } catch (e) {
            error.value = 'Erreur lors du chargement des événements'
        } finally {
            loading.value = false
        }
    }

    async function fetchEvenement(id) {
        loading.value = true
        try {
            const response = await api.get(`/evenements/${id}`)
            evenement.value = response.data
        } catch (e) {
            error.value = 'Événement introuvable'
        } finally {
            loading.value = false
        }
    }

    async function creerEvenement(data) {
        const response = await api.post('/evenements', data)
        evenements.value.push(response.data)
        return response.data
    }

    async function supprimerEvenement(id) {
        await api.delete(`/evenements/${id}`)
        evenements.value = evenements.value.filter(e => e.id !== id)
    }

    return {
        evenements, evenement, loading, error,
        fetchEvenements, fetchEvenement,
        creerEvenement, supprimerEvenement
    }
})