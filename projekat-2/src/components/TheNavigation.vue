<script setup lang="ts"></script>

<template>
  <nav>
    <div class="branding">
      <img src="@/assets/SkriptLogo.png" alt="Branding Logo" />
    </div>

    <ul class="navigation">
      <li><RouterLink class="link" :to="{ name: 'home' }">Home</RouterLink></li>
      <li><RouterLink class="link" :to="{ name: 'newProduct' }">New</RouterLink></li>
      <li><RouterLink class="link" :to="{ name: 'products' }">Products</RouterLink></li>
      <li><RouterLink class="link" :to="{ name: 'myProfile' }">My Profile</RouterLink></li>
      <li><RouterLink class="link" :to="{ name: 'login' }">Login</RouterLink></li>
      <li><RouterLink class="link" :to="{ name: 'register' }">Register</RouterLink></li>
      <li><button class="link">Logout</button></li>
    </ul>
  </nav>
</template>

<style scoped></style>
