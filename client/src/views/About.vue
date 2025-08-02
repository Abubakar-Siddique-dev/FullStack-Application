<template>
  <section class=" text-white py-14">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
      <!-- Text Content -->
      <div>
        <h2 class="text-gray-400 mb-2">Welcome, Your Company Name</h2>
        <h1 class="text-3xl md:text-4xl font-bold mb-6">Why Choose Us?</h1>
        <ul class="space-y-4 text-lg text-gray-300">
          <li>
            <span class="semi-bold">Expertise:</span> Our team consists of experienced IT professionals who are passionate about staying up-to-date with the latest industry trends.
          </li>
          <li>
            <span>Customization:</span> We understand that every business is unique. That's why we create solutions tailored to your specific needs and goals.
          </li>
          <li>
            <span>Customer-Centric Approach:</span> We prioritize your satisfaction and provide top-notch support to address your concerns.
          </li>
          <li>
            <span>Affordability:</span> We offer competitive pricing without compromising on quality.
          </li>
          <li>
            <span>Reliability:</span> Count on us to be there when you need us. We're committed to being available and responsive 24/7.
          </li>
        </ul>
        <div class="mt-8 flex gap-4">
          <router-link  to="/contact"  class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold">
      <button>
        Connect Now
      </button>
    </router-link>
    <router-link  to="/services" class="border border-white text-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black transition">
      <button >
        Learn More
      </button>
    </router-link>       
        </div>
      </div>

      <!-- Image -->
      <div class="flex justify-center">
        <img src="/images/about.png" alt="Why Choose Us" class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto" />
      </div>
    </div>
  </section>
</template>

<script setup>
// No script logic needed for this page
</script>

<style scoped>
</style>





