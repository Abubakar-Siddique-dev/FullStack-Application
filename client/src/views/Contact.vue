<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const success = ref('')
const error = ref('')

const handleSubmit = () => {
  success.value = ''
  error.value = ''

  if (!form.name || !form.email || !form.message) {
    error.value = '❗ Please fill all fields.'
    return
  }

  // Show data in console
  console.log('📩 Contact Form Data:', {
    name: form.name,
    email: form.email,
    message: form.message
  })

  success.value = '✅ Thank you! We will contact you shortly.'

  // Clear form
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<template>
  <section class="text-white min-h-screen flex flex-col py-12 px-4 md:px-6 max-w-6xl mx-auto">
    <!-- Contact Section -->
    <div class="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
      <!-- Left Image -->
      <div>
        <img src="/images/support.png" alt="Contact" class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto" />
      </div>

      <!-- Right Form -->
      <div>
        <h1 class="text-3xl md:text-4xl font-bold mb-4">Contact Us</h1>
        <form @submit.prevent="handleSubmit" class="grid gap-4">
          <input
            v-model="form.name"
            type="text"
            placeholder="Your Name"
            class="bg-[#3b3b3b] text-white p-3 rounded border border-gray-600"
            required
          />
          <input
            v-model="form.email"
            type="email"
            placeholder="Your Email"
            class="bg-[#3b3b3b] text-white p-3 rounded border border-gray-600"
            required
          />
          <textarea
            v-model="form.message"
            placeholder="Your Message"
            rows="7"
            class="bg-[#3b3b3b] text-white p-3 rounded border border-gray-600"
            required
          ></textarea>
          <button class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded">
            Send Message
          </button>
          <p class="text-green-400 mt-2">{{ success }}</p>
        </form>
      </div>
    </div>
  </section>
  <section>
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13612.415490354246!2d73.08487855584637!3d30.676217481274644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b7fc5f65c751%3A0xb5f17e730625a55!2zVW5pdmVyc2l0eSBvZiBTYWhpd2FsINis2KfZhdi524Eg2LPYp9uB24zZiNin2YQ!5e0!3m2!1sen!2s!4v1753248604770!5m2!1sen!2s" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </section>
</template>
