<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 7</div>
      <h1 class="step-title">Vervoer</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Met welk vervoer wil je lokaal reizen?</h2>
      
      <div class="transport-grid">
        <div 
          class="transport-option"
          :class="{ selected: selectedTransport === 'walking' }"
          @click="selectTransport('walking')"
        >
          <svg class="transport-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5,5.5C14.59,5.5 15.5,4.59 15.5,3.5C15.5,2.41 14.59,1.5 13.5,1.5C12.41,1.5 11.5,2.41 11.5,3.5C11.5,4.59 12.41,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7.08C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V12H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z"/>
          </svg>
          <div class="transport-label">Te voet</div>
        </div>
        
        <div 
          class="transport-option"
          :class="{ selected: selectedTransport === 'car' }"
          @click="selectTransport('car')"
        >
          <svg class="transport-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z"/>
          </svg>
          <div class="transport-label">Huurauto</div>
        </div>
        
        <div 
          class="transport-option"
          :class="{ selected: selectedTransport === 'bus' }"
          @click="selectTransport('bus')"
        >
          <svg class="transport-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18,11H6V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M4,16C4,16.88 4.39,17.67 5,18.22V20A1,1 0 0,0 6,21H7A1,1 0 0,0 8,20V19H16V20A1,1 0 0,0 17,21H18A1,1 0 0,0 19,20V18.22C19.61,17.67 20,16.88 20,16V6C20,2.5 16.42,2 12,2C7.58,2 4,2.5 4,6V16Z"/>
          </svg>
          <div class="transport-label">OV</div>
        </div>
        
        <div 
          class="transport-option"
          :class="{ selected: selectedTransport === 'motorcycle' }"
          @click="selectTransport('motorcycle')"
        >
          <svg class="transport-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
          </svg>
          <div class="transport-label">Motor</div>
        </div>
        
        <div 
          class="transport-option"
          :class="{ selected: selectedTransport === 'plane' }"
          @click="selectTransport('plane')"
        >
          <svg class="transport-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.56,3.91C21.15,4.5 21.15,5.45 20.56,6.03L16.67,9.92L18.79,19.11L17.38,20.53L13.5,13.1L9.6,17L9.96,19.47L8.89,20.53L7.13,17.35L3.94,15.58L5,14.5L7.5,14.87L11.37,11L3.94,7.09L5.36,5.68L14.55,7.8L18.44,3.91C19.03,3.33 19.97,3.33 20.56,3.91Z"/>
          </svg>
          <div class="transport-label">Vliegtuig</div>
        </div>
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!selectedTransport"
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
  name: 'Step7',
  data() {
    return {
      selectedTransport: ''
    }
  },
  methods: {
    selectTransport(transport) {
      this.selectedTransport = transport;
    },
    previousStep() {
      this.$router.push('/step/6');
    },
    nextStep() {
      if (this.selectedTransport) {
        this.$router.push('/step/8');
      }
    }
  }
}
</script>
