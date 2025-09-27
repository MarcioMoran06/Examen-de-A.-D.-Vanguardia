<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-4xl mx-auto">
      <header class="mb-6 flex items-center justify-between">
        <h1 class="text-3xl font-bold">Aseguradora</h1>
        <div>
          <button @click="toggleForm" class="px-3 py-2 rounded bg-blue-500 text-white">Nueva Póliza</button>
        </div>
      </header>

      <transition name="fade">
        <div v-if="showForm" class="mb-6">
          <PolicyForm :initial="editing" @saved="onSaved" @cancel="closeForm"/>
        </div>
      </transition>

      <PolicyList @edit="onEdit"/>
    </div>
  </div>
</template>

<script>
import PolicyList from './components/PolicyList.vue'
import PolicyForm from './components/PolicyForm.vue'

export default {
  components: { PolicyList, PolicyForm },
  data() {
    return {
      showForm: false,
      editing: null
    }
  },
  methods: {
    toggleForm() {
      this.editing = null
      this.showForm = !this.showForm
    },
    onEdit(policy) {
      this.editing = policy
      this.showForm = true
    },
    onSaved() {
      this.editing = null
      this.showForm = false
      // Emitir evento para que PolicyList recargue: lo más simple es forzar recarga remonte.
      // Aquí recarga completa de la página para devs (opción simple)
      location.reload()
    },
    closeForm() {
      this.showForm = false
      this.editing = null
    }
  }
}
</script>
