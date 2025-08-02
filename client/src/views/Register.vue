<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification' 

const toast = useToast() // 
const router = useRouter()

const form = reactive({
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const isSubmitting = ref(false)

const handleSubmit = async () => {
  if (!form.username || !form.email || !form.phone || !form.password || !form.confirmPassword) {
    toast.warning('⚠️ Please fill in all fields.')
    return
  }

  if (form.password !== form.confirmPassword) {
    toast.error('Passwords do not match.')
    return
  }

  try {
    isSubmitting.value = true

    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: form.username,
        email: form.email,
        phone: form.phone,
        password: form.password
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      toast.error(data.message || 'Registration failed.')
      console.warn("Register failed:", data)
      return
    }

    toast.success('🎉 Registration successful!')
    router.push('/')

  } catch (err) {
    console.error("Error during registration:", err)
    toast.error('Something went wrong. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>


<template>
  <section class="py-12 min-h-screen bg-[#1f1f1f] text-white">
    <main>
      <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-10 max-w-screen-xl mx-auto px-6">
        <!-- Image -->
        <div class="registration-image">
          <img
            src="/images/register.png"
            alt="A girl is trying to fill the registration"
            class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"
          />
        </div>

        <!-- Form -->
        <div class="registration-form">
          <h1 class="text-3xl font-bold mb-6 text-center">Register Now</h1>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label for="username" class="block mb-1">Username</label>
              <input
                v-model="form.username"
                type="text"
                id="username"
                class="w-full p-2 border border-gray-500 rounded bg-[#2d2d2d] focus:outline-none"
              />
            </div>

            <div>
              <label for="email" class="block mb-1">Email</label>
              <input
                v-model="form.email"
                type="email"
                id="email"
                class="w-full p-2 border border-gray-500 rounded bg-[#2d2d2d] focus:outline-none"
              />
            </div>

            <div>
              <label for="phone" class="block mb-1">Phone</label>
              <input
                v-model="form.phone"
                type="tel"
                id="phone"
                class="w-full p-2 border border-gray-500 rounded bg-[#2d2d2d] focus:outline-none"
              />
            </div>

            <div>
              <label for="password" class="block mb-1">Password</label>
              <input
                v-model="form.password"
                type="password"
                id="password"
                class="w-full p-2 border border-gray-500 rounded bg-[#2d2d2d] focus:outline-none"
              />
            </div>

            <div>
              <label for="confirm-password" class="block mb-1">Confirm Password</label>
              <input
                v-model="form.confirmPassword"
                type="password"
                id="confirm-password"
                class="w-full p-2 border border-gray-500 rounded bg-[#2d2d2d] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded transition duration-200 disabled:opacity-50"
            >
              {{ isSubmitting ? 'Registering...' : 'Register Now' }}
            </button>
          </form>
        </div>
      </div>
    </main>
  </section>
</template>
