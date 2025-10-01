<template>
  <div class="flex items-center space-x-2">
    <label for="city-filter" class="text-sm font-medium text-gray-600 whitespace-nowrap"
      >Фільтр по місту:</label
    >

    <select
      id="city-filter"
      :value="selectedCity"
      @change="handleCityChange"
      class="p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-700 cursor-pointer transition duration-150 ease-in-out w-full sm:w-auto"
    >
      <option value="">ВСІ міста</option>

      <option v-for="city in cities" :key="city" :value="city">
        {{ city }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  selectedCity: string | null
  cities: string[]
}>()

const emit = defineEmits(['update:selectedCity'])

const handleCityChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:selectedCity', target.value || null)
}
</script>
