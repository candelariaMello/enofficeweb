<template>
  <div class="page-notfound">
    <div class="notfound">
      <div class="notfound-icon">
        <i class="fas fa-exclamation-triangle"></i>
      </div>
      <h1>404</h1>
      <h2>¡Oops! Página No Encontrada</h2>
      <p>
        Lo sentimos, pero la página que buscas no existe, ha sido eliminada, el nombre ha cambiado o no está disponible temporalmente
      </p>
      <BaseButton variant="primary" @click="goHome">BACK HOME</BaseButton>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>
<style>
.page-notfound {
  position: relative;
  height: 100vh;
}

.page-notfound .notfound {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  max-width: 560px;
  width: 100%;
  padding-left: 180px;
  line-height: 1.1;
}

.page-notfound .notfound .notfound-icon {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 140px;
  height: 140px;
  background-color: #f2f5f8;
  border-radius: 50%;
}

.page-notfound .notfound .notfound-icon i {
  font-size: 60px;
  color: #ff6b6b;
}

.page-notfound .notfound h1 {
  font-size: 65px;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.page-notfound .notfound h2 {
  font-size: 21px;
  font-weight: 300;
  margin: 0;
  text-transform: uppercase;
}

.page-notfound .notfound p {
  line-height: 1.2;
  margin: 20px 0;
}
</style>
