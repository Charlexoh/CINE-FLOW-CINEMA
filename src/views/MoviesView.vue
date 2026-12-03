<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>MOVIE MENU</h1>
      </div>
    </div>

    <section class="movies-menu-div">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="grid-items"
      >
        <router-link
          v-if="movie.route"
          :to="movie.route"
        >
          <img
            class="movies-menu-picture"
            :src="movie.image"
            :alt="movie.title"
          />

          <h3 class="movie-text-color">
            {{ movie.title }}
          </h3>
        </router-link>

        <template v-else>
          <img
            class="movies-menu-picture"
            :src="movie.image"
            :alt="movie.title"
          />

          <h3 class="movie-text-color">
            {{ movie.title }}
          </h3>
        </template>

        <h3 class="price-tag">
          <span class="old-price">
            {{ formatPrice(movie.oldPrice) }}
          </span>

          {{ formatPrice(movie.price) }}
        </h3>

        <router-link
          v-if="movie.route"
          :to="movie.route"
        >
          <button class="buy-tickets-btn" type="button">
            Buy Tickets
          </button>
        </router-link>

        <button
          v-else
          class="buy-tickets-btn"
          type="button"
        >
          Buy Tickets
        </button>
      </div>
    </section>

    <footer>
      <h3 class="footer-section">
        © 2026 CINE FLOW Cinema. All Rights Reserved.
      </h3>
    </footer>
  </div>
</template>

<script>
import AppNavbar from "../components/AppNavbar.vue";

export default {
  name: "MoviesView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      movies: [
        {
          id: 1,
          title: "Behind The Scenes",
          image: require("@/assets/images/BehindTheScenes.png"),
          oldPrice: 40000,
          price: 32000,
          route: "/movie/6",
        },
        {
          id: 2,
          title: "Final Destination",
          image: require("@/assets/images/Final Destination.jpg"),
          oldPrice: 50000,
          price: 40000,
          route: null,
        },
        {
          id: 3,
          title: "Rise Of Igbinogun",
          image: require("@/assets/images/Rise_Of_Igbinogun.jpg"),
          oldPrice: 45000,
          price: 36000,
          route: null,
        },
        {
          id: 4,
          title: "The Waiter",
          image: require("@/assets/images/The_Waiter.jpg"),
          oldPrice: 60000,
          price: 48000,
          route: null,
        },
        {
          id: 5,
          title: "Omo Ghetto",
          image: require("@/assets/images/Omo_Ghetto.jpg"),
          oldPrice: 60000,
          price: 48000,
          route: null,
        },
        {
          id: 6,
          title: "Ori Rebirth",
          image: require(
            "@/assets/images/Ori-Rebirth-official-poster-2025-Nollywire-817x1024-1.jpg"
          ),
          oldPrice: 45000,
          price: 36000,
          route: null,
        },
        {
          id: 7,
          title: "Battle On Buka Street",
          image: require("@/assets/images/Battle_On_Buka_Street.jpg"),
          oldPrice: 40000,
          price: 32000,
          route: null,
        },
        {
          id: 8,
          title: "Merry Men 2",
          image: require("@/assets/images/Merry_Men2.jpg"),
          oldPrice: 50000,
          price: 40000,
          route: null,
        },
        {
          id: 9,
          title: "Wakanda Forever",
          image: require("@/assets/images/Wakanda_Forever.jpg"),
          oldPrice: 60000,
          price: 48000,
          route: null,
        },
        {
          id: 10,
          title: "Mufasa The Lion King",
          image: require("@/assets/images/Mufasa the lion king.jpg"),
          oldPrice: 50000,
          price: 40000,
          route: null,
        },
        {
          id: 11,
          title: "Aqua Man",
          image: require("@/assets/images/Aqua_Man.jpg"),
          oldPrice: 40000,
          price: 32000,
          route: null,
        },
        {
          id: 12,
          title: "Soole",
          image: require("@/assets/images/Aki_And_Pawpaw.jpg"),
          oldPrice: 45000,
          price: 36000,
          route: null,
        },
        {
          id: 13,
          title: "Behind The Scenes",
          image: require("@/assets/images/BehindTheScenes.png"),
          oldPrice: 50000,
          price: 40000,
          route: null,
        },
        {
          id: 14,
          title: "Dejavu",
          image: require("@/assets/images/Dejavu.jpg"),
          oldPrice: 45000,
          price: 36000,
          route: null,
        },
        {
          id: 15,
          title: "Ada Omo Daddy",
          image: require("@/assets/images/Ada_Omo_Daddy.jpg"),
          oldPrice: 40000,
          price: 32000,
          route: null,
        },
        {
          id: 16,
          title: "Soole",
          image: require("@/assets/images/Aki_And_Pawpaw.jpg"),
          oldPrice: 60000,
          price: 48000,
          route: null,
        },
      ],
    };
  },

  methods: {
    formatPrice(amount) {
      return `₦${amount.toLocaleString()}`;
    },
  },
};
</script>