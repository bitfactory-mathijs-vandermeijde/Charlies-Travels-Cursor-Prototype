<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 6</div>
      <h1 class="step-title">Reisdata</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Heb je al specifieke reisdata?</h2>
      
      <div class="toggle-group">
        <button 
          class="toggle-btn"
          :class="{ selected: hasSpecificDates === true }"
          @click="setHasSpecificDates(true)"
        >
          JA
        </button>
        <button 
          class="toggle-btn"
          :class="{ selected: hasSpecificDates === false }"
          @click="setHasSpecificDates(false)"
        >
          NEE
        </button>
      </div>
      
      <div v-if="hasSpecificDates === true">
        <h2 class="question">Waar en wanneer land je in Kenia?</h2>
        
        <div class="form-group">
          <input 
            type="text" 
            class="form-input" 
            placeholder="Typ hier ..." 
            v-model="location"
          />
        </div>
        
        <div class="date-group">
          <input 
            type="text" 
            class="date-input" 
            placeholder="-- / -- / --" 
            v-model="departureDate"
          />
          <input 
            type="text" 
            class="date-input" 
            placeholder="-- : --" 
            v-model="departureTime"
          />
        </div>
      </div>
      
      <div v-if="hasSpecificDates === false">
        <h2 class="question">Wanneer zou je de reis willen maken?</h2>
        
        <div class="form-group">
          <select class="form-input" v-model="preferredPeriod">
            <option value="">Kies een optie</option>
            <option value="spring">Lente</option>
            <option value="summer">Zomer</option>
            <option value="autumn">Herfst</option>
            <option value="winter">Winter</option>
          </select>
        </div>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!isValid"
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
  name: 'Step6',
  data() {
    return {
      hasSpecificDates: null,
      location: '',
      departureDate: '',
      departureTime: '',
      preferredPeriod: ''
    }
  },
  computed: {
    isValid() {
      if (this.hasSpecificDates === null) return false;
      if (this.hasSpecificDates === true) {
        return this.location && this.departureDate && this.departureTime;
      } else {
        return this.preferredPeriod;
      }
    }
  },
  methods: {
    setHasSpecificDates(value) {
      this.hasSpecificDates = value;
      // Reset other fields when switching
      if (value) {
        this.preferredPeriod = '';
      } else {
        this.location = '';
        this.departureDate = '';
        this.departureTime = '';
      }
    },
    previousStep() {
      this.$router.push('/step/5');
    },
    nextStep() {
      if (this.isValid) {
        this.$router.push('/step/7');
      }
    }
  }
}
</script>
