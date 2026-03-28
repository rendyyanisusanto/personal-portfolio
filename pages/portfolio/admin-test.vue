<template>
  <div>
    <h1>ADMIN TEST CONTENT</h1>
    <div class="test-div">This should be visible.</div>
    <PrimaryButton to="/">Test Button</PrimaryButton>
    <SectionHeader title="Test Header" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin' }) // no middleware!
</script>
