<template>
  <div class="min-h-screen bg-slate-50 flex font-sans text-slate-900">
    <AdminSidebar class="w-64 flex-shrink-0 border-r bg-white hidden md:block z-10" />
    <div class="flex-grow flex flex-col max-h-screen overflow-hidden">
      <AdminTopbar class="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0 z-0" />
      <main class="flex-grow overflow-auto p-6 md:p-8 bg-slate-50">
        <div class="max-w-6xl mx-auto">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
