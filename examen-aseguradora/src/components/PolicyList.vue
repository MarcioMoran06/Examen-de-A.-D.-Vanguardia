<template>
  <div class="p-6">
    <h2 class="text-2xl font-semibold mb-4">Pólizas</h2>
    <div v-if="loading">Cargando...</div>
    <div v-else>
      <table class="min-w-full bg-white shadow rounded">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-2 text-left">Número</th>
            <th class="p-2 text-left">Tipo</th>
            <th class="p-2 text-left">Titular</th>
            <th class="p-2 text-right">Monto</th>
            <th class="p-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in policies" :key="p.numeroPoliza" class="border-t">
            <td class="p-2">{{ p.numeroPoliza }}</td>
            <td class="p-2">{{ p.tipoSeguro }}</td>
            <td class="p-2">{{ p.titular }}</td>
            <td class="p-2 text-right">{{ formatMoney(p.monto) }}</td>
            <td class="p-2 text-center">
              <button @click="$emit('edit', p)" class="px-2 py-1 mr-2 rounded bg-yellow-400">Editar</button>
              <button @click="remove(p.numeroPoliza)" class="px-2 py-1 rounded bg-red-500 text-white">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { getPolicies, deletePolicy } from '../api/policies'

export default {
  name: 'PolicyList',
  data() {
    return {
      policies: [],
      loading: true
    }
  },
  methods: {
    async fetch() {
      this.loading = true
      try {
        const res = await getPolicies()
        this.policies = res.data
      } catch (err) {
        console.error(err)
        alert('Error al cargar pólizas')
      } finally {
        this.loading = false
      }
    },
    formatMoney(v) {
      return new Intl.NumberFormat().format(v)
    },
    async remove(numero) {
      if (!confirm(`Eliminar póliza ${numero}?`)) return
      try {
        await deletePolicy(numero)
        this.fetch()
      } catch (err) {
        console.error(err)
        alert('Error al eliminar')
      }
    }
  },
  mounted() {
    this.fetch()
  }
}
</script>
