<template>
  <div id="app">
    <div class="background-decoration"></div>
    <div class="container">
      <!-- Header with logo -->
      <div class="header">
        <img src="/media/CT-Logo.svg" alt="Charlie's Travels" class="logo" />
      </div>
      
      <!-- Progress bar -->
      <div class="progress-container">
        <template v-for="step in 10" :key="step">
          <div 
            class="progress-step"
            :class="{ 
              'active': step <= currentStep, 
              'inactive': step > currentStep 
            }"
          >
            {{ step }}
          </div>
          <div 
            v-if="step < 10"
            class="progress-connector"
            :class="{ 'inactive': step >= currentStep }"
          ></div>
        </template>
      </div>
      
      <!-- Main content -->
      <div class="card">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    currentStep() {
      const path = this.$route.path;
      const match = path.match(/\/step\/(\d+)/);
      return match ? parseInt(match[1]) : 1;
    }
  }
}
</script>
