<script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  import {useCounterStore} from '@/stores/counter.js'

const ListadoPokemones = ref([])
const pinia = useCounterStore()

function elegir (pokemon){
  pinia.elegirPokemon(pokemon)
  alert("Elegiste a " + pokemon.name)
}

async function Mostrar() {
  try {
    const respuesta = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151')
    ListadoPokemones.value = respuesta.data.results.map((pokemon, index) => ({
      id: index + 1,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
    }))
  }
  catch (error) {
    console.log('Error en la respuesta de la API:', error)
  }
}

onMounted(Mostrar)


</script>

<template>
  <h1>Listado de pokemones</h1>

  <div class="pokemon-container">
    <div v-for="i in ListadoPokemones" :key="i.id" class="pokemon-card">
      <p>{{ i.id }} <br> {{ i.name.charAt(0).toUpperCase() + i.name.slice(1) }}</p>
      <img :src="i.image" alt="">
      <input type="button" @click="elegir(i)" value="elegir">
    </div>
  </div>


</template>


<style scoped>

/* ====== CONTENEDOR ====== */
.pokemon-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 35px;
  margin-top: 35px;
  padding: 35px;

  background: #ff1b1c; /* Rojo Pokédex */
  border-radius: 35px;

  border: 8px solid #2a75bb;
  box-shadow:
    0 0 0 6px #ffcb05,
    0 10px 30px rgba(0,0,0,0.45);

  position: relative;
}

/* Lucecita Pokédex */
.pokemon-container::before {
  content: "";
  width: 28px;
  height: 28px;
  position: absolute;
  top: 12px;
  left: 12px;
  background: #00eaff;
  border-radius: 50%;
  border: 4px solid white;
  box-shadow: 0 0 15px #00eaff;
}

/* ====== TARJETA DE POKÉMON ====== */
.pokemon-card {
  background: #ffffff;
  width: 200px;
  padding: 20px;
  border-radius: 25px;

  border: 6px solid #2a75bb;
  box-shadow:
    0 0 0 4px #ffcb05,
    0 12px 25px rgba(0,0,0,0.45);

  display: flex;
  flex-direction: column;
  align-items: center;

  transition: 0.25s ease;
  cursor: pointer;
}

.pokemon-card:hover {
  transform: scale(1.08) translateY(-8px);
  box-shadow:
    0 0 0 4px #ff1b1c,
    0 16px 40px rgba(255,0,0,0.6);
}

/* ====== TEXTO DE LA TARJETA ====== */
.pokemon-card p {
  color: #2a75bb;
  font-weight: 900;
  font-size: 22px;
  text-align: center;

  text-shadow:
    1px 1px 0 #ffcb05,
    2px 2px 0 #ff1b1c;

  margin-bottom: 12px;
  letter-spacing: 1px;
}

/* ====== IMAGEN DEL POKÉMON ====== */
.pokemon-card img {
  width: 140px;
  height: 140px;

  border-radius: 50%;
  border: 6px solid #2a75bb;
  box-shadow:
    0 0 0 4px #ffcb05,
    0 6px 12px rgba(0,0,0,0.4);

  background: white;
  margin-bottom: 15px;
  transition: 0.25s ease;
}

.pokemon-card:hover img {
  transform: rotate(-5deg) scale(1.07);
}

/* ====== BOTÓN ELEGIR ====== */
.pokemon-card input[type="button"] {
  padding: 10px 22px;
  font-size: 18px;
  font-weight: 900;

  color: white;
  background: #2a75bb;

  border: 4px solid #ffcb05;
  border-radius: 20px;

  box-shadow: 0 4px 12px rgba(0,0,0,0.35);
  transition: 0.25s ease;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.pokemon-card input[type="button"]:hover {
  background: #ff1b1c;
  border-color: white;
  transform: scale(1.1);
  box-shadow: 0 8px 18px rgba(255,0,0,0.6);
}

/* ====== TITULO ====== */
h1 {
  text-align: center;
  margin-top: 25px;

  color: #2a75bb;
  font-size: 2.4rem;
  font-weight: 900;
  letter-spacing: 2px;

  text-shadow:
    2px 2px 0px #ffcb05,
    4px 4px 0px #ff1b1c;
}

</style>