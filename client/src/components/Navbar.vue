<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isOpen = ref(false)

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/service' },
  { name: 'Contact', path: '/contact' },
  { name: 'SignUp', path: '/register' },
  { name: 'Login', path: '/login' },
]

const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <header class=" text-white">
    <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <!-- Logo -->
      <router-link to="/" class="text-2xl font-bold text-blue-600">NexusTech</router-link>

      <!-- Desktop Links -->
      <ul class="hidden md:flex gap-6">
        <li v-for="link in navLinks" :key="link.path">
          <router-link
            :to="link.path"
            class="hover:text-blue-400"
            :class="{ 'text-blue-500 font-semibold': route.path === link.path }"
          >
            {{ link.name }}
          </router-link>
        </li>
      </ul>

      <!-- Mobile Toggle -->
      <button class="md:hidden" @click="toggle">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Sidebar -->
    <transition name="slide">
      <div v-if="isOpen" class="fixed top-0 left-0 w-64 h-full bg-gray-900 p-6 z-50 md:hidden">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold">Menu</h2>
          <button class="text-white text-2xl" @click="toggle">×</button>
        </div>
        <ul class="flex flex-col gap-5">
          <li v-for="link in navLinks" :key="link.path">
            <router-link
              :to="link.path"
              class="hover:text-blue-400"
              :class="{ 'text-blue-500 font-semibold': route.path === link.path }"
              @click="toggle"
            >
              {{ link.name }}
            </router-link>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from {
  transform: translateX(-100%);
}
.slide-enter-to {
  transform: translateX(0%);
}
.slide-leave-from {
  transform: translateX(0%);
}
.slide-leave-to {
  transform: translateX(-100%);
}
</style>
