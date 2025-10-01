<script setup lang="ts">
defineProps<{
  searchTerm: string
}>()

const emit = defineEmits(['update:searchTerm'])

const updateSearch = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:searchTerm', target.value)
}
</script>

<template>
  <div class="search-bar-wrapper">
    <div class="search-bar">
      <span class="search-icon">🔍</span>
      <input
        type="text"
        :value="searchTerm"
        @input="updateSearch"
        placeholder="Пошук за ім'ям, email або містом..."
        class="search-input"
      />
      <span v-if="searchTerm" class="clear-icon" @click="emit('update:searchTerm', '')">✕</span>
    </div>
  </div>
</template>

<style scoped>
.search-bar-wrapper {
  animation: slideDown 0.4s ease;
}

.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-bar:focus-within {
  border-color: #3b82f6;
  box-shadow: 0 4px 20px rgba(59, 130, 246, 0.2);
  transform: translateY(-2px);
}

.search-icon {
  font-size: 20px;
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.search-bar:focus-within .search-icon {
  transform: scale(1.2) rotate(10deg);
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  background: transparent;
  color: #1f2937;
}

.search-input::placeholder {
  color: #9ca3af;
  transition: color 0.3s ease;
}

.search-input:focus::placeholder {
  color: #d1d5db;
}

.clear-icon {
  font-size: 18px;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.2s ease;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.clear-icon:hover {
  background: #fee2e2;
  color: #ef4444;
  transform: scale(1.1) rotate(90deg);
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
