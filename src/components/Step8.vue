<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 8</div>
      <h1 class="step-title">Verblijf</h1>
    </div>
    
    <div class="content">
      <h2 class="question">In wat voor soort accomodatie wil je verblijven?</h2>
      
      <div class="options-grid">
        <div 
          class="option-card"
          :class="{ selected: selectedAccommodation === 'accomodatie1' }"
          @click="selectAccommodation('accomodatie1')"
        >
          <img src="/media/Lustrumreis.png" alt="Accomodatie 1" class="option-image" />
          <div class="option-label">Accomodatie 1</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedAccommodation === 'accomodatie2' }"
          @click="selectAccommodation('accomodatie2')"
        >
          <img src="/media/Familiereis.png" alt="Accomodatie 2" class="option-image" />
          <div class="option-label">Accomodatie 2</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedAccommodation === 'accomodatie3' }"
          @click="selectAccommodation('accomodatie3')"
        >
          <img src="/media/Lovebirdsreis.png" alt="Accomodatie 3" class="option-image" />
          <div class="option-label">Accomodatie 3</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedAccommodation === 'accomodatie4' }"
          @click="selectAccommodation('accomodatie4')"
        >
          <img src="/media/Groepsreis.png" alt="Accomodatie 4" class="option-image" />
          <div class="option-label">Accomodatie 4</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedAccommodation === 'accomodatie5' }"
          @click="selectAccommodation('accomodatie5')"
        >
          <img src="/media/Vriendenreis.png" alt="Accomodatie 5" class="option-image" />
          <div class="option-label">Accomodatie 5</div>
        </div>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          @click="nextStep"
        >
          Start →
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step8',
  data() {
    return {
      selectedAccommodation: ''
    }
  },
  methods: {
    selectAccommodation(accommodation) {
      this.selectedAccommodation = accommodation;
    },
    previousStep() {
      this.$router.push('/step/7');
    },
    nextStep() {
      this.$router.push('/step/9');
    }
  }
}
</script>
