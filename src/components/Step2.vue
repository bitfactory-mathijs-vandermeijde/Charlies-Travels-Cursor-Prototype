<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 2</div>
      <h1 class="step-title">Aantal reizigers</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Met hoeveel mensen ga je op reis?</h2>
      
      <div class="number-selector">
        <button 
          v-for="num in numbers"
          :key="num"
          class="number-option"
          :class="{ selected: selectedNumber === num }"
          @click="selectNumber(num)"
        >
          {{ num }}
        </button>
      </div>
      
      <div class="form-group" v-if="selectedNumber === '11+'">
        <input 
          type="text" 
          class="form-input" 
          placeholder="Typ hier ..." 
          v-model="customNumber"
        />
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!selectedNumber"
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
  name: 'Step2',
  data() {
    return {
      selectedNumber: '',
      customNumber: '',
      numbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11+']
    }
  },
  methods: {
    selectNumber(num) {
      this.selectedNumber = num;
      if (num !== '11+') {
        this.customNumber = '';
      }
    },
    previousStep() {
      this.$router.push('/step/1');
    },
    nextStep() {
      if (this.selectedNumber) {
        this.$router.push('/step/3');
      }
    }
  }
}
</script>
