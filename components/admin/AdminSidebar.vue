<template>
  <aside class="flex flex-col h-full bg-slate-900 text-slate-300">
    <div class="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
      <NuxtLink to="/admin" class="text-xl font-display font-bold text-white tracking-tight">
        Admin<span class="text-primary-500">Panel</span>
      </NuxtLink>
    </div>

    <nav class="flex-grow py-6 px-4 flex flex-col gap-2 overflow-y-auto">
      <NuxtLink to="/admin" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors" activeClass="bg-primary-600 text-white hover:bg-primary-600">
        <Icon name="heroicons:home" class="w-5 h-5" />
        <span class="text-sm font-medium">Dashboard</span>
      </NuxtLink>
      <NuxtLink to="/admin/portfolio" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors" activeClass="bg-primary-600 text-white hover:bg-primary-600">
        <Icon name="heroicons:briefcase" class="w-5 h-5" />
        <span class="text-sm font-medium">Portfolio</span>
      </NuxtLink>
      <NuxtLink to="/admin/achievements" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors" activeClass="bg-primary-600 text-white hover:bg-primary-600">
        <Icon name="heroicons:trophy" class="w-5 h-5" />
        <span class="text-sm font-medium">Achievements</span>
      </NuxtLink>
      <NuxtLink to="/admin/insights" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors" activeClass="bg-primary-600 text-white hover:bg-primary-600">
        <Icon name="heroicons:document-text" class="w-5 h-5" />
        <span class="text-sm font-medium">Insights</span>
      </NuxtLink>
    </nav>

    <div class="p-4 border-t border-slate-800 flex flex-col gap-2 shrink-0">
      <NuxtLink to="/admin/profile" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
        <Icon name="heroicons:user" class="w-5 h-5" />
        <span class="text-sm font-medium">Profile</span>
      </NuxtLink>
      <NuxtLink to="/admin/settings" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
        <Icon name="heroicons:cog-8-tooth" class="w-5 h-5" />
        <span class="text-sm font-medium">Settings</span>
      </NuxtLink>
      <button @click="logout" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors w-full text-left mt-2">
        <Icon name="heroicons:arrow-left-on-rectangle" class="w-5 h-5" />
        <span class="text-sm font-medium">Logout</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
const supabase = useSupabaseClient()
const router = useRouter()

const logout = async () => {
  await supabase.auth.signOut()
  router.push('/admin/login')
}
</script>
