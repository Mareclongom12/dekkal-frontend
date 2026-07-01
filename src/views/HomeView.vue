<template>
  <div class="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100 flex items-center justify-center px-4">
    <div class="max-w-2xl text-center">
      <h1 class="text-5xl font-bold text-gray-900 mb-4">
        Bienvenue sur <span class="text-orange-600">Dëkkal</span>
      </h1>
      <p class="text-lg text-gray-600 mb-10">
        La plateforme de gestion d'événements au Sénégal
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <router-link
            to="/evenements"
            class="px-6 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition"
        >
          Voir les événements
        </router-link>
        <router-link
            to="/login"
            class="px-6 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
        >
          Se connecter
        </router-link>
        <router-link
            to="/register"
            class="px-6 py-3 bg-white text-gray-800 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
        >
          S'inscrire
        </router-link>
      </div>
    </div>
  </div>
</template>