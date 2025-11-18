<script setup>
import { useCounterStore } from '@/stores/counter.js'
import { ref, onMounted } from 'vue'
import axios from 'axios'

const Pinia = useCounterStore()
const mensaje = ref("")
const teamName = ref("")
const Miequipo = ref([])

async function guardar() {
  try {
    const data = {
      nombre: teamName.value,
      pokemones: Pinia.seleccionados.map(p => ({
        id: p.id,
        name: p.name,
        image: p.image
      }))
    }

    const respuesta = await axios.post('http://localhost:3000/api/guardar', data)
    console.log("Equipo guardado correctamente:", respuesta.data)
    mensaje.value = "Equipo guardado correctamente"
    Pinia.seleccionados = []
    Miequipo.value.push(data)
  } catch (error) {
    console.error("Error al guardar:", error)
    mensaje.value = "Error para conectar a la base de datos. "
  }
}

async function Mostrar() {
  try {
    const respuesta = await axios.get('http://localhost:3000/api/listado')
      Miequipo.value = respuesta.data;
  }
  catch (error) {
    console.log('Error en la respuesta de la API:', error)
  }
}

onMounted(Mostrar)

</script>

<template>
  <div class="contenedor">
    <h1>Mi equipo Pokémon</h1>

    <div v-if="Pinia.seleccionados.length === 0">
      <p>No hay Pokémon seleccionados.</p>
    </div>

    <div v-else class="equipo">
      <div v-for="poke in Pinia.seleccionados" :key="poke.id" class="pokemon">
        <p>{{ poke.id }} - {{ poke.name }}</p>
        <img :src="poke.image" alt="imagen pokemon" />
      </div>
    </div>

    <label>Nombre del equipo:</label>
    <input type="text" v-model="teamName" />

    <button @click="guardar">Guardar</button>

    <p>{{ mensaje }}</p>
  </div>

   <h1>Listado de mis equipos</h1>
  <div v-for="i in Miequipo" :key="i.id">
    <p>{{ i.nombre }}</p>
    <p>{{ i.pokemones }}</p>
  </div>
</template>

<style scoped>

/* ====== CONTENEDOR PRINCIPAL (ESTILO POKÉDEX) ====== */
.contenedor {
  max-width: 900px;
  margin: 40px auto;
  padding: 35px;
  background: #ff1b1c; /* rojo pokédex */
  
  border-radius: 35px;
  border: 8px solid #2a75bb; /* borde azul Pokémon fuerte */
  
  box-shadow:
    0 0 0 8px #ffcb05,  /* borde amarillo externo */
    0 10px 30px rgba(0, 0, 0, 0.45);
  
  position: relative;
}

/* Detalles tipo luces Pokédex */
.contenedor::before {
  content: "";
  width: 25px;
  height: 25px;
  background: #00f0ff;
  border: 4px solid white;
  border-radius: 50%;
  position: absolute;
  top: 18px;
  left: 18px;
  box-shadow: 0 0 15px #00e5ff;
}

/* ====== TITULOS ====== */
h1 {
  text-align: center;
  color: #ffffff;
  font-size: 2.3rem;
  font-weight: 900;
  letter-spacing: 2px;
  text-shadow: 2px 2px 0px #2a75bb, 4px 4px 0px #ffcb05;
  margin-bottom: 25px;
}

/* ====== TARJETAS DE POKÉMON ====== */
.equipo {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  justify-content: center;
  margin-bottom: 35px;
}

/* Tarjeta estilo Pokédex */
.pokemon {
  background: linear-gradient(145deg, #ffffff, #e0e0e0);
  padding: 20px;
  width: 160px;
  border-radius: 18px;

  border: 5px solid #2a75bb;
  box-shadow:
    0 0 0 4px #ffcb05,
    0 8px 18px rgba(0, 0, 0, 0.45);

  text-align: center;
  transition: 0.3s ease;
}

.pokemon:hover {
  transform: scale(1.08) translateY(-5px);
  box-shadow:
    0 0 0 4px #ff1b1c,
    0 12px 25px rgba(255, 0, 0, 0.5);
}

.pokemon img {
  width: 110px;
  height: 110px;
  margin-top: 10px;
  filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
}

/* ====== INPUT Y LABEL ====== */
label {
  display: block;
  font-size: 20px;
  color: #fff;
  font-weight: 900;
  margin-bottom: 8px;
  text-shadow: 2px 2px 0 #2a75bb;
}

input[type="text"] {
  width: 100%;
  padding: 14px;
  border-radius: 15px;
  font-size: 18px;
  
  border: 4px solid #ffcb05;
  background: #fff;
  
  box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
  margin-bottom: 25px;
  outline: none;
  transition: 0.25s;
}

input[type="text"]:focus {
  border-color: #2a75bb;
  box-shadow: 0 0 12px #2a75bb;
}

/* ====== BOTÓN POKÉBALL ====== */
button {
  width: 100%;
  padding: 14px;
  background: #2a75bb;
  color: white;
  font-size: 22px;
  font-weight: 800;
  border-radius: 18px;

  border: 5px solid #ffcb05;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.45);

  transition: 0.3s ease;
  letter-spacing: 1px;
  text-transform: uppercase;
}

button:hover {
  background: #ff1b1c;
  border-color: white;
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 10px 20px rgba(255, 0, 0, 0.6);
}

/* ====== MENSAJE ====== */
p {
  color: #fff;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
}

/* ====== LISTA DE EQUIPOS GUARDADOS ====== */

.listado-equipos {
  margin-top: 40px;
  padding: 25px;
  border-radius: 25px;

  background: #ffffffdd;
  border: 6px solid #2a75bb;

  box-shadow:
    0 0 0 4px #ffcb05,
    0 10px 25px rgba(0,0,0,0.35);
}

.listado-equipos h1 {
  color: #2a75bb;
  text-shadow: 2px 2px 0px #ffcb05;
}

.listado-equipos p {
  color: #2a75bb;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

</style>