<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 9</div>
      <h1 class="step-title">Bevestiging</h1>
    </div>
    
    <div class="content">
      <div class="confirmation">
        <h2 class="confirmation-title">Je reisplan wordt gemaakt!</h2>
        
        <p class="confirmation-text">
          In de volgende stap kun je jouw contactgegevens achterlaten,
          om direct toegang te krijgen tot reisplannen die lijken op jouw
          reis.
        </p>
        
        <p class="confirmation-text">
          Een Travel Agent zal dan spoedig contact met je opnemen om je
          reis werkelijkheid te maken!
        </p>
      </div>
      
      <div class="button-group">
        <div></div>
        <button 
          class="btn btn-next"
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
  name: 'Step9',
  methods: {
    nextStep() {
      this.$router.push('/step/10');
    }
  }
}
</script>
