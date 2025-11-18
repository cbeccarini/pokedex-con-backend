<script setup>
import { useCounterStore } from '@/stores/counter.js';
import { onMounted, ref} from 'vue';
import axios from 'axios';
var mensaje = ref("")
const Pinia = useCounterStore()
var teamName=ref("")


var Pokemon = ref({
  id: '',
  name: '',
  equipo: '',
})

var PokemonEquipo = ref([])

async function guardar() {
  try {
    const respuesta = await axios.post('https://localhost:3000/api/guardar',{
      id: Pokemon.value.id,
      name: Pokemon.value.name,
      equipo: Pokemon.value
    })
    if(respuesta.data.success){
      mensaje.value= "Se a agregado correctamente el equipo"
      PokemonEquipo.value.push({...Pokemon.value})
    }else{
      mensaje.value= "Error al guardar el quipo"
    }
    
  } catch (error) {
    mensaje.value = ('Error en la respuesta de la API:', error)
  }
}

async function MostrarEquipo() {
  try {
    const respuesta = await axios.get('https://localhost:3000/api/listado')
    PokemonEquipo.value= respuesta.data;
    
  }  catch (error) {
    mensaje.value = ('Error en la respuesta de la API:', error)
  }
}

onMounted(MostrarEquipo)
</script>
<template> 
<form @submit.prevent="guardar()">
  Nombre del equipo:<input type="text" name="Nombre del Equipo" v-model="teamName">
  <input type="submit" value="Guardar">
</form>
<p v-if="mensaje">{{ mensaje }}</p>

<h2>{{teamName}}</h2>
<div v-for = "poke in PokemonEquipo" :key="poke">
<p>{{poke.id}} {{ poke.name }}</p>
<img :src="poke.image" alt="">
</div>

 <h1>Mi equipo</h1>
<div v-for = "poke in Pinia.seleccionados" :key="poke">
<p>{{poke.id}} {{ poke.name }}</p>
<img :src="poke.image" alt="">
</div>
  


</template>

<style scoped>

/* ======= CONTENEDOR DEL FORMULARIO ======= */
form {
  max-width: 700px;
  margin: 30px auto;
  padding: 25px;

  background: #ff1b1c; /* rojo pokédex */
  border-radius: 25px;

  border: 6px solid #2a75bb;
  box-shadow:
      0 0 0 6px #ffcb05,
      0 10px 25px rgba(0,0,0,0.45);

  display: flex;
  flex-direction: column;
  gap: 15px;
  font-weight: 700;
  color: white;
}

form::before {
  content: "";
  width: 22px;
  height: 22px;
  background: #00eaff;
  position: absolute;
  border-radius: 50%;
  border: 3px solid #ffffff;
  box-shadow: 0 0 10px #00eaff;
  top: 12px;
  left: 12px;
}

/* ======= INPUT DE TEXTO ======= */
input[type="text"] {
  padding: 12px;
  font-size: 18px;
  border-radius: 10px;

  border: 4px solid #ffcb05;
  background: #ffffff;
  outline: none;

  box-shadow: inset 0 0 10px rgba(0,0,0,0.25);
  transition: 0.25s;
}

input[type="text"]:focus {
  border-color: #2a75bb;
  box-shadow: 0 0 12px #2a75bb;
}

/* ======= BOTÓN "GUARDAR" ======= */
input[type="submit"] {
  padding: 12px 18px;
  font-size: 20px;
  font-weight: 900;
  border-radius: 12px;

  background: #2a75bb;
  color: white;
  text-transform: uppercase;

  border: 5px solid #ffcb05;
  letter-spacing: 1px;

  cursor: pointer;
  transition: 0.3s;

  box-shadow: 0 6px 14px rgba(0,0,0,0.45);
}

input[type="submit"]:hover {
  background: #ff1b1c;
  border-color: white;
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 10px 20px rgba(255,0,0,0.6);
}

/* ======= MENSAJE ======= */
p {
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  margin-top: 20px;
  color: #2a75bb;
  text-shadow: 1px 1px #ffcb05;
}

/* ======= TÍTULOS ======= */
h1, h2 {
  text-align: center;
  margin-top: 30px;
  font-weight: 900;
  letter-spacing: 2px;

  color: #2a75bb;
  text-shadow:
      2px 2px 0px #ffcb05,
      4px 4px 0px #ff1b1c;
}

/* ======= TARJETAS DE POKÉMON ======= */
div > img {
  width: 120px;
  height: 120px;
  margin: 10px auto;
  display: block;
}

div > p {
  text-align: center;
  font-weight: 800;
  font-size: 18px;
  color: #ff1b1c;
  text-shadow:
      1px 1px 0 #2a75bb,
      2px 2px 0 #ffcb05;
}

div[key] {
  display: flex;
  flex-direction: column;
  align-items: center;

  background: #ffffff;
  border: 6px solid #2a75bb;
  padding: 15px;
  margin: 20px auto;
  width: 200px;
  border-radius: 20px;

  box-shadow:
      0 0 0 4px #ffcb05,
      0 10px 25px rgba(0,0,0,0.35);

  transition: 0.3s;
}

div[key]:hover {
  transform: scale(1.06) translateY(-5px);
  box-shadow:
      0 0 0 4px #ff1b1c,
      0 12px 35px rgba(255,0,0,0.5);
}

</style>
