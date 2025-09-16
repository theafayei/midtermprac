<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand" href="#"><strong>Pet Adoption</strong></a>

        <div>
          <router-link to="/" class="btn btn-light me-2">Home</router-link>
          <router-link to="/pets" class="btn btn-light me-2">Pets</router-link>
          <router-link to="/adopt" class="btn btn-light">Adopt</router-link>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <router-view></router-view>
    </div>
  </div>
</template>
