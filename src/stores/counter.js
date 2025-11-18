
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const PokemonEquipo = ref([])
  const seleccionados = ref([])
  function elegirPokemon(pokemon) {
    seleccionados.value.push(pokemon)
  }

  function guardarEquipo() {
    PokemonEquipo.value.push(...seleccionados.value)
    seleccionados.value = []
  }
  return { PokemonEquipo, seleccionados, elegirPokemon, guardarEquipo }
})

