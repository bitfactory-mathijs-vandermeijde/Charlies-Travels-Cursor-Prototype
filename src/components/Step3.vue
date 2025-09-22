<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 3</div>
      <h1 class="step-title">Type Activiteiten</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Wat voor activiteiten wil je doen?</h2>
      
      <div class="toggle-group">
        <button 
          class="toggle-btn"
          :class="{ selected: selectedActivity === 'actief' }"
          @click="selectActivity('actief')"
        >
          Actief
        </button>
        <button 
          class="toggle-btn"
          :class="{ selected: selectedActivity === 'avontuurlijk' }"
          @click="selectActivity('avontuurlijk')"
        >
          Avontuurlijk
        </button>
        <button 
          class="toggle-btn"
          :class="{ selected: selectedActivity === 'cultureel' }"
          @click="selectActivity('cultureel')"
        >
          Cultureel
        </button>
        <button 
          class="toggle-btn"
          :class="{ selected: selectedActivity === 'ontspannen' }"
          @click="selectActivity('ontspannen')"
        >
          Ontspannen
        </button>
      </div>
      
      <div class="options-grid">
        <div 
          class="option-card"
          :class="{ selected: selectedSpecific === 'activiteit1' }"
          @click="selectSpecific('activiteit1')"
        >
          <img src="/media/Lustrumreis.png" alt="Activiteit 1" class="option-image" />
          <div class="option-label">Activiteit 1</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedSpecific === 'activiteit2' }"
          @click="selectSpecific('activiteit2')"
        >
          <img src="/media/Familiereis.png" alt="Activiteit 2" class="option-image" />
          <div class="option-label">Activiteit 2</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedSpecific === 'activiteit3' }"
          @click="selectSpecific('activiteit3')"
        >
          <img src="/media/Lovebirdsreis.png" alt="Activiteit 3" class="option-image" />
          <div class="option-label">Activiteit 3</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedSpecific === 'activiteit4' }"
          @click="selectSpecific('activiteit4')"
        >
          <img src="/media/Groepsreis.png" alt="Activiteit 4" class="option-image" />
          <div class="option-label">Activiteit 4</div>
        </div>
        
        <div 
          class="option-card"
          :class="{ selected: selectedSpecific === 'activiteit5' }"
          @click="selectSpecific('activiteit5')"
        >
          <img src="/media/Vriendenreis.png" alt="Activiteit 5" class="option-image" />
          <div class="option-label">Activiteit 5</div>
        </div>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!selectedActivity || !selectedSpecific"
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
  name: 'Step3',
  data() {
    return {
      selectedActivity: '',
      selectedSpecific: ''
    }
  },
  methods: {
    selectActivity(activity) {
      this.selectedActivity = activity;
    },
    selectSpecific(specific) {
      this.selectedSpecific = specific;
    },
    previousStep() {
      this.$router.push('/step/2');
    },
    nextStep() {
      if (this.selectedActivity && this.selectedSpecific) {
        this.$router.push('/step/4');
      }
    }
  }
}
</script>
