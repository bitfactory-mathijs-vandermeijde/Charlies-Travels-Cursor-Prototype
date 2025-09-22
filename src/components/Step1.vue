<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 1</div>
      <h1 class="step-title">Type Reis</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Naar wat voor type reis ben jij opzoek?</h2>
      
      <div class="options-grid">
        <div 
          class="option-card"
          :class="{ selected: selectedType === 'lustrum' }"
          @click="selectType('lustrum')"
        >
          <img src="/media/Lustrumreis.png" alt="Lustrumreis" class="option-image" />
          <div class="option-label">Lustrumreis</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedType === 'familie' }"
          @click="selectType('familie')"
        >
          <img src="/media/Familiereis.png" alt="Familiereis" class="option-image" />
          <div class="option-label">Familiereis</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedType === 'lovebirds' }"
          @click="selectType('lovebirds')"
        >
          <img src="/media/Lovebirdsreis.png" alt="Lovebirds reis" class="option-image" />
          <div class="option-label">Lovebirds reis</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedType === 'groep' }"
          @click="selectType('groep')"
        >
          <img src="/media/Groepsreis.png" alt="Groepsreis" class="option-image" />
          <div class="option-label">Groepsreis</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedType === 'vrienden' }"
          @click="selectType('vrienden')"
        >
          <img src="/media/Vriendenreis.png" alt="Vriendenreis" class="option-image" />
          <div class="option-label">Vriendenreis</div>
        </div>
      </div>
      
      <div class="button-group">
        <div></div>
        <button 
          class="btn btn-next"
          :disabled="!selectedType"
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
  name: 'Step1',
  data() {
    return {
      selectedType: ''
    }
  },
  methods: {
    selectType(type) {
      this.selectedType = type;
    },
    nextStep() {
      if (this.selectedType) {
        this.$router.push('/step/2');
      }
    }
  }
}
</script>
