<template>
  <div class="p-6 border rounded bg-white shadow">
    <h2 class="text-xl font-semibold mb-4">{{ isEdit ? 'Editar' : 'Crear' }} Póliza</h2>
    <form @submit.prevent="submit">
      <div class="mb-3">
        <label class="block">Número de Póliza</label>
        <input v-model="form.numeroPoliza" :disabled="isEdit" required class="w-full p-2 border rounded"/>
      </div>
      <div class="mb-3">
        <label class="block">Tipo de Seguro</label>
        <select v-model="form.tipoSeguro" required class="w-full p-2 border rounded">
          <option disabled value="">Selecciona</option>
          <option>Auto</option>
          <option>Vida</option>
          <option>Hogar</option>
          <option>Salud</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="block">Titular</label>
        <input v-model="form.titular" required class="w-full p-2 border rounded"/>
      </div>
      <div class="mb-3">
        <label class="block">Monto</label>
        <input v-model.number="form.monto" type="number" min="0" required class="w-full p-2 border rounded"/>
      </div>
      <div class="flex gap-3">
        <button class="px-4 py-2 rounded bg-green-500 text-white" type="submit">{{ isEdit ? 'Guardar' : 'Crear' }}</button>
        <button type="button" class="px-4 py-2 rounded bg-gray-300" @click="$emit('cancel')">Cancelar</button>
      </div>
    </form>
  </div>
</template>

<script>
import { createPolicy, updatePolicy } from '../api/policies'

export default {
  name: 'PolicyForm',
  props: {
    initial: { type: Object, default: null }
  },
  data() {
    return {
      form: {
        numeroPoliza: '',
        tipoSeguro: '',
        titular: '',
        monto: 0
      }
    }
  },
  computed: {
    isEdit() {
      return !!this.initial
    }
  },
  watch: {
    initial: {
      immediate: true,
      handler(v) {
        if (v) this.form = { ...v }
      }
    }
  },
  methods: {
    async submit() {
      try {
        if (this.isEdit) {
          await updatePolicy(this.form.numeroPoliza, this.form)
          alert('Póliza actualizada')
        } else {
          await createPolicy(this.form)
          alert('Póliza creada')
          this.form = { numeroPoliza: '', tipoSeguro: '', titular: '', monto: 0 }
        }
        this.$emit('saved')
      } catch (err) {
        console.error(err)
        alert('Error al guardar')
      }
    }
  }
}
</script>
