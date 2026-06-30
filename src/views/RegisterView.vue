<template>
  <div>
    <h1>Inscription</h1>
    <form @submit.prevent="handleRegister">
      <input v-model="form.name" type="text" placeholder="Nom complet" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Mot de passe" required />
      <input v-model="form.password_confirmation" type="password" placeholder="Confirmer mot de passe" required />
      <select v-model="form.role">
        <option value="participant">Participant</option>
        <option value="organisateur">Organisateur</option>
      </select>
      <button type="submit">S'inscrire</button>
    </form>
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'

const router = useRouter()
const auth = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'participant'
})
const message = ref('')

async function handleRegister() {
  try {
    await auth.register(form.value)
    router.push('/dashboard')
  } catch (e) {
    message.value = 'Erreur lors de l\'inscription'
  }
}
</script>