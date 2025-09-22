<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 4</div>
      <h1 class="step-title">Locaties</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Waar wil je zeker heen?</h2>
      
      <div class="options-grid">
        <div 
          class="option-card"
          :class="{ selected: selectedLocation === 'locatie1' }"
          @click="selectLocation('locatie1')"
        >
          <img src="/media/Lustrumreis.png" alt="Locatie 1" class="option-image" />
          <div class="option-label">Locatie 1</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedLocation === 'locatie2' }"
          @click="selectLocation('locatie2')"
        >
          <img src="/media/Familiereis.png" alt="Locatie 2" class="option-image" />
          <div class="option-label">Locatie 2</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedLocation === 'locatie3' }"
          @click="selectLocation('locatie3')"
        >
          <img src="/media/Lovebirdsreis.png" alt="Locatie 3" class="option-image" />
          <div class="option-label">Locatie 3</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedLocation === 'locatie4' }"
          @click="selectLocation('locatie4')"
        >
          <img src="/media/Groepsreis.png" alt="Locatie 4" class="option-image" />
          <div class="option-label">Locatie 4</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedLocation === 'locatie5' }"
          @click="selectLocation('locatie5')"
        >
          <img src="/media/Vriendenreis.png" alt="Locatie 5" class="option-image" />
          <div class="option-label">Locatie 5</div>
        </div>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!selectedLocation"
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
  name: 'Step4',
  data() {
    return {
      selectedLocation: ''
    }
  },
  methods: {
    selectLocation(location) {
      this.selectedLocation = location;
    },
    previousStep() {
      this.$router.push('/step/3');
    },
    nextStep() {
      if (this.selectedLocation) {
        this.$router.push('/step/5');
      }
    }
  }
}
</script>
