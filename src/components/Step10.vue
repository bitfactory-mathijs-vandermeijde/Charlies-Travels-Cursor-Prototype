<template>
  <div>
    <div class="step-header">
      <div class="step-number">Stap 10</div>
      <h1 class="step-title">Contactgegevens</h1>
    </div>
    
    <div class="content">
      <h2 class="question">Wat is je naam?</h2>
      
      <div class="form-group">
        <input 
          type="text" 
          class="form-input" 
          placeholder="Typ hier ..." 
          v-model="name"
        />
      </div>
      
      <h2 class="question">Hoe kunnen we je bereiken?</h2>
      
      <div class="form-group">
        <input 
          type="tel" 
          class="form-input" 
          placeholder="+31 6 12345678" 
          v-model="phone"
        />
      </div>
      
      <div class="form-group">
        <input 
          type="email" 
          class="form-input" 
          placeholder="naam@domein.com" 
          v-model="email"
        />
      </div>
      
      <div class="button-group">
        <button class="btn btn-back" @click="previousStep">
          ← Terug
        </button>
        <button 
          class="btn btn-next"
          :disabled="!isValid"
          @click="submit"
        >
          Verstuur →
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step10',
  data() {
    return {
      name: '',
      phone: '',
      email: ''
    }
  },
  computed: {
    isValid() {
      return this.name && this.phone && this.email;
    }
  },
  methods: {
    previousStep() {
      this.$router.push('/step/9');
    },
    submit() {
      if (this.isValid) {
        // Here you would typically send the data to a server
        alert('Bedankt! Je gegevens zijn verzonden. Een Travel Agent neemt spoedig contact met je op.');
        // Reset form or redirect to a thank you page
        this.$router.push('/step/1');
      }
    }
  }
}
</script>
