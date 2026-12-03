<template>
  <div>
    <section class="partners-section">
      <h2>OUR PARTNERS</h2>

      <div class="partner-logos">
        <img
          src="@/assets/images/AfricanMagic.jpg"
          alt="African Magic"
        />

        <img
          src="@/assets/images/imax.png"
          alt="IMAX"
        />

        <img
          src="@/assets/images/nigerianfilmcorp.jpg"
          alt="Nigeria Film Corporation"
        />

        <img
          src="@/assets/images/Genesislogo.png"
          alt="Genesis"
        />

        <img
          src="@/assets/images/Filmonelogo.png"
          alt="FilmOne"
        />
      </div>
    </section>

    <section class="newsletter">
      <h2>SUBSCRIBE TO OUR NEWSLETTER</h2>

      <h3>
        Stay up to date with our Newsletter. Never miss an update.
      </h3>

      <div>
        <input
          v-model="email"
          class="enter-email"
          type="email"
          placeholder="Enter your email"
        />

        <button
          class="subscribe-button subscribe"
          type="button"
          @click="subscribe"
        >
          SUBSCRIBE
        </button>
      </div>

      <p v-if="message">
        {{ message }}
      </p>
    </section>

    <footer>
      <h3 class="footer-section">
        &copy; 2026 CINE FLOW Cinema. All Rights Reserved.
      </h3>
    </footer>
  </div>
</template>

<script>
export default {
  name: "FooterSection",

  data() {
    return {
      email: "",
      message: "",
    };
  },

  methods: {
    subscribe() {
      if (!this.email.trim()) {
        this.message = "Please enter your email.";
        return;
      }

      this.message = "Subscription successful.";
      this.email = "";
    },
  },
};
</script>