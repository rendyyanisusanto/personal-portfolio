<template>
  <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-white -z-10"></div>
    <div class="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary-100/40 rounded-full blur-3xl -z-10"></div>
    
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div class="max-w-2xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium mb-6 animate-fade-in-up">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          System Builder & Educator
        </div>
        
        <h1 class="text-5xl lg:text-7xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-6 animate-fade-in-up animation-delay-100">
          {{ settings?.hero_title || 'Hi, I build robust systems.' }}
        </h1>
        
        <p class="text-lg lg:text-xl text-slate-600 mb-8 max-w-lg leading-relaxed animate-fade-in-up animation-delay-200">
          {{ settings?.hero_description || profile?.title }}
        </p>
        
        <div class="flex flex-wrap items-center gap-4 animate-fade-in-up animation-delay-300">
          <PrimaryButton to="/portfolio" class="!px-8 !py-4 text-base">View Portfolio</PrimaryButton>
          <NuxtLink to="/insights" class="px-8 py-4 bg-white text-slate-700 text-base font-medium rounded-lg hover:bg-slate-50 transition-colors border border-slate-200 shadow-sm">
            Read Insights
          </NuxtLink>
        </div>
      </div>
      
      <div class="relative lg:ml-auto animate-fade-in">
        <div class="relative w-72 h-72 lg:w-[450px] lg:h-[450px] mx-auto">
          <div class="absolute inset-0 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
          <img :src="profile?.photo_url || '/photo1.png'" alt="Profile Photo" class="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-xl hover:scale-105 transition-transform duration-500" />
          
          <div class="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 animate-bounce-slow">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Icon name="heroicons:check-badge-solid" class="w-6 h-6" />
              </div>
              <div>
                <p class="text-sm font-bold text-slate-900">5+ Years</p>
                <p class="text-xs text-slate-500">Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  profile: Object,
  settings: Object
})
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(20px);
}
.animate-fade-in {
  animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}
.animation-delay-100 { animation-delay: 100ms; }
.animation-delay-200 { animation-delay: 200ms; }
.animation-delay-300 { animation-delay: 300ms; }
.animate-bounce-slow { animation: bounce 3s infinite; }

@keyframes fadeInUp {
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  to { opacity: 1; }
}
</style>
