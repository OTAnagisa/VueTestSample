import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchUserProfile, updateUserProfile } from '@/services/settingsService'
import type { UserProfile } from '@/types/settings'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile>({
    name: '',
    role: '',
    email: '',
    phone: '',
    language: '日本語',
  })

  const isLoaded = ref(false)
  const isLoading = ref(false)

  const initials = computed(() =>
    profile.value.name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase(),
  )

  const loadProfile = async () => {
    if (isLoading.value) return

    isLoading.value = true
    try {
      profile.value = await fetchUserProfile()
      isLoaded.value = true
    } finally {
      isLoading.value = false
    }
  }

  const saveProfile = async (payload: UserProfile) => {
    isLoading.value = true
    try {
      profile.value = await updateUserProfile(payload)
    } finally {
      isLoading.value = false
    }
  }

  const signOut = () => {
    profile.value = {
      name: '',
      role: '',
      email: '',
      phone: '',
      language: '日本語',
    }
    isLoaded.value = false
  }

  return {
    profile,
    initials,
    isLoaded,
    isLoading,
    loadProfile,
    saveProfile,
    signOut,
  }
})

