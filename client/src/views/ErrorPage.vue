<script setup>
</script>

<template>
    <section class="flex items-center justify-center min-h-screen  text-white px-6">
      <div class="text-center">
        <h1 class="text-8xl font-bold text-blue-600">404</h1>
        <h2 class="text-3xl font-semibold mt-4">Page Not Found</h2>
        <p class="mt-2 text-gray-400">Oops! The page you're looking for doesn't exist.<br>
        If you believe there's an issue, feel free to report it, and we'll look into it.</p>

        <div class="flex flex-col sm:flex-row justify-center gap-4 my-4">
      <router-link  to="/"  class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold">
      <button>
        Go Back Home
      </button>
    </router-link>
    <router-link   to="/contact" class="border border-white text-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black transition">
      <button >
        report problem
      </button>
    </router-link>
    </div>
      </div>
    </section>
  </template>
  

  
