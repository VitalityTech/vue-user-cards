import { ref, computed } from 'vue'

export interface User {
  id: number
  name: string
  email: string
  address: {
    city: string
  }
}

const API_URL = 'https://jsonplaceholder.typicode.com/users'

export function useUsers() {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastFetched = ref<number | null>(null)

  const searchTerm = ref('')
  const selectedCity = ref<string | null>(null)

  async function fetchUsers(force = false) {
    const now = Date.now()
    if (!force && lastFetched.value && now - lastFetched.value < 60000 && users.value.length) {
      return
    }

    loading.value = true
    error.value = null
    try {
      const res = await fetch(API_URL)
      if (!res.ok) {
        throw new Error(`Помилка HTTP: ${res.status}`)
      }
      users.value = (await res.json()) as User[]
      lastFetched.value = Date.now()
    } catch (e: any) {
      console.error('Fetch error:', e)
      error.value = e.message || 'Невідома помилка завантаження'
    } finally {
      loading.value = false
    }
  }

  const cities = computed(() => {
    const set = new Set<string>()
    users.value.forEach((u) => {
      if (u.address?.city) set.add(u.address.city)
    })
    return Array.from(set).sort()
  })

  const filteredUsers = computed(() => {
    let result = users.value

    if (selectedCity.value) {
      result = result.filter((u) => u.address.city === selectedCity.value)
    }

    if (searchTerm.value) {
      const lowerCaseSearch = searchTerm.value.toLowerCase()
      result = result.filter((u) => u.name.toLowerCase().includes(lowerCaseSearch))
    }

    return result
  })

  fetchUsers()

  return {
    loading,
    error,
    cities,
    searchTerm,
    selectedCity,
    filteredUsers,
  }
}
