<script setup lang="ts">
import type { User } from '@/composables/useUsers'

defineProps<{
  user: User
}>()
</script>

<template>
  <div class="user-card p-6 border-2 border-gray-200 rounded-xl shadow-sm bg-white">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar">
        {{ user.name.charAt(0).toUpperCase() }}
      </div>
      <h2 class="text-xl font-bold text-gray-800">{{ user.name }}</h2>
    </div>

    <div class="space-y-2">
      <p class="text-gray-700 flex items-center gap-2">
        <span class="icon">✉️</span>
        <span class="text-sm">{{ user.email }}</span>
      </p>
      <p class="text-gray-700 flex items-center gap-2">
        <span class="icon">📍</span>
        <span class="text-sm font-medium">{{ user.address.city }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.user-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  animation: fadeIn 0.5s ease;
  cursor: pointer;
}

.user-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 12px 28px -8px rgba(59, 130, 246, 0.3);
  border-color: #3b82f6;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transition: transform 0.3s ease;
}

.user-card:hover .avatar {
  transform: rotate(360deg) scale(1.1);
}

.icon {
  font-size: 16px;
  transition: transform 0.2s ease;
}

.user-card:hover .icon {
  transform: scale(1.2);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
