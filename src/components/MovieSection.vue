<template>
  <section class="movies-div">
    <div
      v-for="movie in movies"
      :key="movie.id"
      class="flex-items"
    >
      <router-link :to="movie.route">
        <img
          class="movies-picture"
          :src="movie.image"
          :alt="movie.title"
        />

        <h3 class="movie-text-color">
          {{ movie.title }}
        </h3>
      </router-link>

      <h3 class="price-tag">
        <span class="old-price">
          {{ formatPrice(movie.oldPrice) }}
        </span>

        {{ formatPrice(movie.price) }}
      </h3>

      <router-link :to="movie.route">
        <button class="buy-ticket-btn">
          Buy Tickets
        </button>
      </router-link>
    </div>
  </section>
</template>

<script>
export default {
  name: "MovieSection",

  data() {
    return {
      movies: [
        {
          id: 1,
          title: "CALL OF MY LIFE",
          image: require("@/assets/images/call_of_my_life.png"),
          oldPrice: 40000,
          price: 32000,
          route: "/movie/1",
        },
        {
          id: 2,
          title: "AJOSEPO",
          image: require("@/assets/images/ajosepo.png"),
          oldPrice: 50000,
          price: 40000,
          route: "/movie/2",
        },
        {
          id: 3,
          title: "IWE ALA",
          image: require("@/assets/images/iweala.png"),
          oldPrice: 45000,
          price: 36000,
          route: "/movie/3",
        },
        {
          id: 4,
          title: "KALAKIRI",
          image: require("@/assets/images/kalakiri.png"),
          oldPrice: 55700,
          price: 44560,
          route: "/movie/4",
        },
        {
          id: 5,
          title: "BLOOD DEBT",
          image: require("@/assets/images/blood_debt.png"),
          oldPrice: 60000,
          price: 48000,
          route: "/movie/5",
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