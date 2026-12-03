<template>
  <div>
    <AppNavbar />
    <HeroSection />
    <MovieSection />
    <CustomerFeedback />
    <FooterSection />
  </div>
</template>

<script>
import AppNavbar from "../components/AppNavbar.vue";
import HeroSection from "../components/HeroSection.vue";
import MovieSection from "../components/MovieSection.vue";
import CustomerFeedback from "../components/CustomerFeedback.vue";
import FooterSection from "../components/FooterSection.vue";

export default {
  name: "HomeView",

  components: {
    AppNavbar,
    HeroSection,
    MovieSection,
    CustomerFeedback,
    FooterSection,
  },
};
</script>