<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>

      <nav>
        <RouterLink to="/equipo">Equipo</RouterLink>
        <RouterLink to="/listado">Listado</RouterLink>
      </nav>

  <RouterView />
</template>

<style scoped>
header {
  background: linear-gradient(135deg, #ff1b1c, #ffce00);
  border-bottom: 5px solid #2a75bb;
  padding: 1.5rem;
  border-radius: 0 0 25px 25px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.25);
}

/* Logo tipo Pokéball */
.logo {
  display: block;
  margin: 0 auto 1.5rem;
  width: 140px;
  filter: drop-shadow(0 4px 8px rgba(255, 255, 255, 0.4));
}

/* ======= NAVBAR ======= */
nav {
  width: 100%;
  text-align: center;
  margin-top: 1.5rem;
  font-size: 18px;
  padding: 0.8rem 0;
}

nav a {
  display: inline-block;
  padding: 0.8rem 1.2rem;
  margin: 0 10px;
  text-decoration: none;
  color: #ffffff;
  background: #2a75bb;            /* Azul Pokémon */
  border: 3px solid #ffcb05;       /* Amarillo Pikachu */
  border-radius: 30px;
  transition: 0.25s ease;
  font-weight: 800;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Hover estilo Pokéball */
nav a:hover {
  background: #ff1b1c;             /* Rojo Pokéball */
  border-color: white;
  color: white;
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.5);
}

/* Activo */
nav a.router-link-exact-active {
  background: #ffcb05;             /* Amarillo Pikachu */
  border-color: #2a75bb;
  color: #2a75bb;
  box-shadow: 0 4px 12px rgba(255, 203, 5, 0.6);
  transform: translateY(-2px);
}

nav a.router-link-exact-active:hover {
  background: #ffe066;
}

/* ======= RESPONSIVE ======= */
@media (min-width: 1024px) {
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 3rem;
  }

  .logo {
    margin: 0;
    width: 160px;
  }

  header .wrapper {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  nav {
    text-align: right;
    margin-top: 0;
    padding: 0.5rem;
    font-size: 1.2rem;
  }
}
</style>
