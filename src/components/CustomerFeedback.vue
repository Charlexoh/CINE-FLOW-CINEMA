<template>
  <section>
    <div class="block-busters">
      <div>
        <h2 class="block-busters-text">
          Customer Feedback
        </h2>
      </div>
    </div>

    <div class="movies-div">
      <div
        v-for="customer in customers"
        :key="customer.id"
        class="flex-item"
      >
        <img
          class="movies-picture"
          :src="customer.image"
          :alt="customer.name"
        />

        <h3 class="movie-text-color">
          {{ customer.name }}
        </h3>

        <audio controls>
          <source :src="customer.audio" type="audio/mpeg" />
          Your browser does not support audio playback.
        </audio>
      </div>
    </div>
  </section>
</template>

<script>
import julietAudio from "@/assets/audios/customer_feedback.mp3";
import myvoiceAudio from "@/assets/audios/customer_feedback2.mp3";
import charlesAudio from "@/assets/audios/customer_feedback2.mp3";
import mysisterAudio from "@/assets/audios/customer_feedback.mp3";

export default {
  name: "CustomerFeedback",

  data() {
    return {
      customers: [
        {
          id: 1,
          name: "Gbenga Juliet",
          image: require("@/assets/images/Gbenga Juliet.jpg"),
          audio: julietAudio,
        },
        {
          id: 2,
          name: "Uche Franklin",
          image: require("@/assets/images/Uche Franklin.jpg"),
          audio: myvoiceAudio,
        },
        {
          id: 3,
          name: "Adebowale Taiwo",
          image: require("@/assets/images/Adebowale Taiwo.jpg"),
          audio: charlesAudio,
        },
        {
          id: 4,
          name: "Chioma Gift",
          image: require("@/assets/images/Chioma Gift.jpg"),
          audio: mysisterAudio,
        },
      ],
    };
  },
};
</script>