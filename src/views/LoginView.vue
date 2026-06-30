<template>
  <div>
    <h1>Connexion</h1>
    <form @submit.prevent="handleLogin">
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Mot de passe" required />
      <button type="submit">Se connecter</button>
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