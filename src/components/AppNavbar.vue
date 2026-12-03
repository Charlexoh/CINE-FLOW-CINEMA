<template>
  <div>
    <header class="header">
      <div>
        <img
          class="cinema-image"
          src="@/assets/images/Cinema Logo.png"
          alt="Cinema logo"
        />
      </div>

      <div class="cinema-name">
        <h1>CINE FLOW</h1>
      </div>

      <div class="logos">
        <img
          class="social-media-logos"
          src="@/assets/images/Black_Ig (2).jpg"
          alt="Facebook"
        />

        <img
          class="social-media-logos"
          src="@/assets/images/Black_Ig (3).jpg"
          alt="Instagram"
        />

        <img
          class="social-media-logos"
          src="@/assets/images/Black_Ig (4).jpg"
          alt="Twitter"
        />

        <img
          class="social-media-logos"
          src="@/assets/images/Black_Ig (5).jpg"
          alt="LinkedIn"
        />
      </div>
    </header>

    <nav class="navgation-bars">
      <button
        class="hamburger"
        type="button"
        aria-label="Open navigation menu"
        :aria-expanded="menuOpen"
        aria-controls="navMenu"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        id="navMenu"
        class="nav-menu"
        :class="{ active: menuOpen }"
      >
        <div class="nav-bars">
          <router-link to="/">Home</router-link>
        </div>

        <div class="nav-bars">
          <router-link to="/movies">Movies</router-link>
        </div>

        <div class="nav-bars">
          <router-link to="/about">About Us</router-link>
        </div>

        <div class="nav-bars">
          <router-link to="/showtime">Showtime</router-link>
        </div>

        <div class="nav-bars">
          <router-link to="/contact">Contact Us</router-link>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: "AppNavbar",

  data() {
    return {
      menuOpen: false,
    };
  },
};
</script>