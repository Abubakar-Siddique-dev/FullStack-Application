<template>
  <section class=" text-white min-h-screen flex flex-col">
    <!-- Hero Section -->
    <main class="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14 max-w-6xl mx-auto px-4 md:px-6 py-14">
  
  <!-- Left: Text Content -->
  <div class="text-center md:text-left">
    <p class="text-gray-400 mb-2 text-sm md:text-base">We are the World Best IT Company</p>
    <h1 class="text-3xl md:text-4xl font-bold mb-4 leading-snug">
      Welcome to Nexus <br />
      Technical
    </h1>
    <p class="text-gray-300 mb-6 text-base md:text-lg leading-relaxed">
      Are you ready to take your business to the next level with cutting-edge IT solutions?
      Look no further! At Nexus Technical, we specialize in providing innovative IT services and
      solutions tailored to meet your unique needs.
    </p>

    <div class="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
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

  <!-- Right: Image -->
  <div class="w-full mt-10 md:mt-0">
    <img
      src="/images/home.png"
      alt="Tech illustration"
      class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"
    />
  </div>
</main>



    <!-- Stats Section -->
    <section class="bg-[#e4e4e4] text-black py-6">
      <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-6 px-4">
        <div>
          <h2 class="text-2xl font-bold">50+</h2>
          <p class="text-sm text-gray-700">Registered Companies</p>
        </div>
        <div>
          <h2 class="text-2xl font-bold">100,00+</h2>
          <p class="text-sm text-gray-700">Happy Clients</p>
        </div>
        <div>
          <h2 class="text-2xl font-bold">500+</h2>
          <p class="text-sm text-gray-700">Well Known Developers</p>
        </div>
        <div>
          <h2 class="text-2xl font-bold">24/7</h2>
          <p class="text-sm text-gray-700">Service</p>
        </div>
      </div>
    </section>
    <!-- Get Started Section -->
<section class="bg-black text-white py-16 px-6 md:px-12">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
    
    <!-- Left: Image -->
    <div class="w-full">
      <img
        src="/images/services.png"
        alt="Get Started Illustration"
        class="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"
      />
    </div>

    <!-- Right: Content -->
    <div class="text-center md:text-left">
      <p class="text-gray-400 mb-2">We are here to help you</p>
      <h2 class="text-3xl md:text-4xl font-bold mb-4">Get Started Today</h2>
      <p class="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
        Ready to take the first step towards a more efficient and secure IT infrastructure?
        Contact us today for a free consultation and let’s discuss how NexusTech can help
        your business thrive in the digital age.
      </p>

      <div class="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
        <router-link to="/contact" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold">
          Contact Now
        </router-link>
        <router-link to="/services" class="border border-white text-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black transition">
          Learn More
        </router-link>
      </div>
    </div>
  </div>
</section>



  </section>
</template>

