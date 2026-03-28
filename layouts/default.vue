<template>
  <div class="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-primary-500 selection:text-white">
    <Navbar />
    
    <main class="flex-grow flex flex-col mt-16">
      <slot />
    </main>

    <Footer />
  </div>
</template>
