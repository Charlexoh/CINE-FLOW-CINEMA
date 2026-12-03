
<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>SHOW TIME</h1>
      </div>
    </div>

    <section class="hero">
      <h2>Today's Showtimes</h2>
      <div class="current-date-time">
        <h3>{{ currentDay }}</h3>
        <p>{{ currentDate }}</p>
        <strong>{{ currentTime }}</strong>
      </div>

      <p>Experience The Latest Nollywood Blockbusters.</p>
    </section>

    <section class="showtime-container">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="movie-card"
      >
        <img :src="movie.image" :alt="movie.title" />

        <div class="movie-info">
          <h2>{{ movie.title }}</h2>

          <p>{{ movie.description }}</p>

          <div class="times">
            <span
              v-for="time in movie.times"
              :key="time"
            >
              {{ time }}
            </span>
          </div>

          <button type="button">
            Book Now
          </button>
        </div>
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
  name: "ShowtimeView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      currentDay: "",
      currentDate: "",
      currentTime: "",
      timerId: null,

      movies: [
        {
          id: 1,
          title: "Call Of My Life",
          description: "Romantic Comedy • Thriller • 1h 47min",
          image: require("@/assets/images/call_of_my_life.png"),
          times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
        },
        {
          id: 2,
          title: "AJOSEPO 2",
          description: "Comedy Drama • Thriller • 2h 10mins",
          image: require("@/assets/images/ajosepo.png"),
          times: ["11:00 AM", "2:00 PM", "6:00 PM", "9:00 PM"],
        },
        {
          id: 3,
          title: "IWE ALA",
          description: "Drama • Thriller • 2hrs 6mins",
          image: require("@/assets/images/iweala.png"),
          times: ["12:00 PM", "3:30 PM", "7:00 PM", "10:00 PM"],
        },
      ],
    };
  },
  mounted() {
  this.updateDateTime();

  this.timerId = setInterval(() => {
    this.updateDateTime();
  }, 1000);
},

beforeUnmount() {
  clearInterval(this.timerId);
},

methods: {
  updateDateTime() {
    const now = new Date();

    this.currentDay = now.toLocaleDateString("en-NG", {
      weekday: "long",
      timeZone: "Africa/Lagos",
    });

    this.currentDate = now.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Africa/Lagos",
    });

    this.currentTime = now.toLocaleTimeString("en-NG", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Africa/Lagos",
    });
  },
},
};
</script>

<style scoped src="../assets/styles/showtime.css"></style>