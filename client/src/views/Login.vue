<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification' 

const toast = useToast() 
const router = useRouter()

const loginForm = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  if (!loginForm.email || !loginForm.password) {
    toast.warning('Please fill in all fields.')
    return
  }

  try {
    console.log('Login Form Data:', { ...loginForm });

    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: loginForm.email,
        password: loginForm.password
      })
    });

    const data = await response.json()

    if (!response.ok) {
      console.error('Login failed with status', response.status)
      toast.error(data.message || 'Invalid email or password.')
      return
    }

    toast.success('Login successful! Redirecting...')
    router.push('/')

  } catch (err) {
    console.error('Login error:', err)
    toast.error('Login failed. Please try again.')
  }
}
</script>



<template>
  <section class="min-h-screen  text-white flex items-center justify-center px-4">
    <main class="grid grid-cols-1 md:grid-cols-2 items-center gap-10 max-w-6xl w-full">
      
      <!-- Image -->
      <div class="registration-image">
        <img
          src="/images/register.png"
          alt="Login illustration"
          class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"
        />
      </div>

      <!-- Login Form -->
      <div class="registration-form w-full">
        <h1 class="text-3xl font-bold mb-6  inline-block pb-1">
          Login Form
        </h1>

        <form @submit.prevent="handleLogin">
          <div>
            <label for="email" class="block mb-1">Email</label>
            <input
              v-model="loginForm.email"
              type="email"
              id="email"
              class="w-full p-3 bg-[#3b3b3b] text-white border border-gray-300 rounded mb-4"
              required
            />
          </div>

          <div>
            <label for="password" class="block mb-1">Password</label>
            <input
              v-model="loginForm.password"
              type="password"
              id="password"
              class="w-full p-3 bg-[#3b3b3b] text-white border border-gray-300 rounded mb-4"
              required
            />
          </div>

          <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded">
            Login Now
          </button>

          <!-- Messages
          <p v-if="error" class="text-red-500 mt-4">{{ error }}</p>
          <p v-if="success" class="text-green-500 mt-4">{{ success }}</p> -->
        </form>
      </div>
    </main>

  </section>
</template>

