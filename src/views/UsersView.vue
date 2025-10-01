<script setup lang="ts">
import { useUsers } from '@/composables/useUsers'
import UserCard from '@/components/UserCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import UsersToolbar from '@/components/UsersToolbar.vue'

const { loading, error, searchTerm, selectedCity, filteredUsers, cities } = useUsers()
</script>

<template>
  <div class="users-view container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-6 text-center">Список користувачів</h1>

    <div
      class="toolbar-wrapper flex flex-col md:flex-row gap-4 mb-6 p-4 border rounded-lg bg-gray-100"
    >
      <SearchBar v-model:searchTerm="searchTerm" class="w-full md:w-1/2" />
      <UsersToolbar v-model:selectedCity="selectedCity" :cities="cities" class="w-full md:w-1/2" />
    </div>

    <div v-if="loading" class="text-center text-blue-500 text-2xl p-8">
      🔄 Завантаження користувачів...
    </div>

    <div
      v-else-if="error"
      class="text-center text-red-600 text-2xl p-8 border border-red-300 bg-red-50 rounded-lg"
    >
      Помилка завантаження даних: {{ error }}
      <p class="text-base text-gray-700 mt-2">Перевірте з'єднання або консоль.</p>
    </div>

    <div
      v-else-if="filteredUsers.length > 0"
      class="user-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <UserCard v-for="user in filteredUsers" :key="user.id" :user="user" />
    </div>

    <div v-else class="text-center text-gray-500 text-xl mt-10 p-8 border rounded-lg">
      ❌ Користувачів не знайдено за заданими критеріями пошуку/фільтрації.
    </div>
  </div>
</template>
