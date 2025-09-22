<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 5</div>
      <h1 class="step-title">Voorkeuren</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Zijn er nog andere dingen die zeker in je reis moeten zitten?</h2>
      
      <div class="form-group">
        <input 
          type="text" 
          class="form-input" 
          placeholder="Typ hier ..." 
          v-model="preferences"
        />
      </div>
      
      <h2 class="question">Ga je voor de bekende highlights, of ontdek je liever verborgen parels?</h2>
      
      <div class="toggle-group">
        <button 
          class="toggle-btn"
          :class="{ selected: selectedPreference === 'highlights' }"
          @click="selectPreference('highlights')"
        >
          HIGHLIGHTS
        </button>
        <button 
          class="toggle-btn"
          :class="{ selected: selectedPreference === 'verborgen' }"
          @click="selectPreference('verborgen')"
        >
          VERBORGEN
        </button>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!selectedPreference"
          @click="nextStep"
        >
          Volgende →
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step5',
  data() {
    return {
      preferences: '',
      selectedPreference: ''
    }
  },
  methods: {
    selectPreference(preference) {
      this.selectedPreference = preference;
    },
    previousStep() {
      this.$router.push('/step/4');
    },
    nextStep() {
      if (this.selectedPreference) {
        this.$router.push('/step/6');
      }
    }
  }
}
</script>
