<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>MOVIE INFO</h1>
      </div>
    </div>

    <section class="movie-info-section">
      <div class="moviein-flex-item1">
        <!-- <video
         class="videos"
         src="/videos/blood_debt.mp4"
         controls
        ></video> -->
        <iframe width="620" height="500" src="https://www.youtube.com/embed/Anze1tNYxIg?si=lKLlHouPuPhMDs0s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>

      <div class="moviein-flex-item2">
        <h2>MOVIE TITLE - BLOOD DEBT</h2>

        <p>
        Directed by Chukwuka "ChukySmiles" Ndife and produced by
        AkwaVogue Films
        </p>

        <p>Crime Drama • Thriller • 1h 47min</p>

        <h3>Synopsis</h3>

        <p>
        During a tense election season in Abuja, the city is rocked by
        brutal murders targeting corrupt politicians and public figures.
        At each crime scene, the killer leaves a chilling warning.
        </p>

        <p>
        Superintendent Danjuma Okoro and Detective Nwagu are assigned to
        investigate. Their search uncovers betrayal connected to a historic
        vigilante group and a powerful senator determined to keep his past
        hidden.
        </p>

        <h3>Key Cast</h3>

        <p>
        Uzoamaka Power Aniunoh, Ebele Okaro, Tony Umez, Patience Ujah,
        Chekwas Michael-Okorie, Ejike Ibedilo and Alaundra Dikese.
        </p>

        <h3>Price</h3>

        <p class="price-tag">
        <span class="old-price">
            {{ formatPrice(movie.oldPrice) }}
        </span>

        {{ formatPrice(movie.price) }}
        </p>

        <h3>Now showing on Fridays</h3>

        <div class="times">
          <button
            v-for="time in movie.times"
            :key="time"
            type="button"
            :class="{ selected: selectedTime === time }"
            @click="selectedTime = time"
          >
            {{ time }}
          </button>
        </div>

        <label for="ticketQuantity5">Ticket Quantity</label>

        <div class="ticket-row">
          <input
            id="ticketQuantity5"
            v-model.number="quantity"
            class="movie-input"
            type="number"
            min="1"
            max="10"
            />

          <button
            class="buy-ticket-bt"
            type="button"
            @click="bookTicket"
          >
            Buy Tickets
          </button>
        </div>

        <p class="ticket-total">
          Total: {{ formatPrice(totalPrice) }}
        </p>

        <p v-if="message" class="booking-message">
          {{ message }}
        </p>
      </div>
    </section>

    <!-- Printable ticket popup -->
    <section
      v-if="showTicket"
      class="ticket-modal"
      @click.self="showTicket = false"
    >
      <div
        id="printableTicket"
        class="printable-ticket"
        role="dialog"
        aria-modal="true"
      >
        <button
          class="close-ticket"
          type="button"
          aria-label="Close ticket"
          @click="showTicket = false"
        >
          ×
        </button>

        <div class="ticket-heading">
          <img
            src="@/assets/images/Cinema Logo.png"
            alt="Cine Flow logo"
          />

          <div>
            <h2>CINE FLOW MOVIE TICKET</h2>
            <p>Booking Reference: {{ bookingReference }}</p>
          </div>
        </div>

        <div class="ticket-details">
          <div>
            <span>Movie</span>
            <strong>{{ movie.title }}</strong>
          </div>

          <div>
            <span>Showtime</span>
            <strong>{{ selectedTime }}</strong>
          </div>

          <div>
            <span>Quantity</span>
            <strong>{{ quantity }}</strong>
          </div>

          <div>
            <span>Price per Ticket</span>
            <strong>{{ formatPrice(movie.price) }}</strong>
          </div>

          <div>
            <span>Total</span>
            <strong>{{ formatPrice(totalPrice) }}</strong>
          </div>

          <div>
            <span>Payment Status</span>
            <strong class="pending-status">Pending</strong>
          </div>
        </div>

        <p class="ticket-note">
          Complete your payment to confirm this reservation.
        </p>

        <div class="ticket-actions">
          <button type="button" @click="printTicket">
            Print Ticket
          </button>

          <button
            type="button"
            @click="$router.push('/movies-booked')"
          >
            Continue Booking
          </button>
        </div>
      </div>
    </section>

    <div class="block-busters">
      <h2 class="block-busters-text">YOU MAY ALSO LIKE</h2>
    </div>

    <section class="movies-div">
      <div
        v-for="recommendation in recommendations"
        :key="recommendation.id"
        class="flex-items"
      >
        <img
          class="movies-picture"
          :src="recommendation.image"
          :alt="recommendation.title"
        />

        <h3 class="movie-text-color">
          {{ recommendation.title }}
        </h3>

        <button class="buy-ticket-btn" type="button">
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
  name: "MovieInfo3View",

  components: {
    AppNavbar,
  },

  data() {
    return {
      quantity: 1,
      selectedTime: "",
      message: "",
      showTicket: false,
      bookingReference: "",

      movie: {
        id: 5,
        title: "Blood Debt",
        oldPrice: 60000,
        price: 48000,
        image: require("@/assets/images/blood_debt.png"),
        times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
        },
      recommendations: [
        {
          id: 1,
          title: "Imported Wives",
          image: require("@/assets/images/Imported wives.jpg"),
        },
        {
          id: 2,
          title: "Ori Rebirth",
          image: require(
            "@/assets/images/Ori-Rebirth-official-poster-2025-Nollywire-817x1024-1.jpg"
          ),
        },
        {
          id: 3,
          title: "Behind The Scenes",
          image: require("@/assets/images/BehindTheScenes.png"),
        },
        {
          id: 4,
          title: "The Waiter",
          image: require("@/assets/images/The_Waiter.jpg"),
        },
      ],
    };
  },

  computed: {
    totalPrice() {
      return this.movie.price * this.quantity;
    },
  },

  methods: {
    formatPrice(amount) {
      return `₦${amount.toLocaleString()}`;
    },

    bookTicket() {
      if (!this.selectedTime) {
        this.message = "Please select a showtime.";
        return;
      }

      if (this.quantity < 1 || this.quantity > 10) {
        this.message = "Ticket quantity must be between 1 and 10.";
        return;
      }

      this.bookingReference =
        "CF-" +
        Math.random().toString(36).substring(2, 10).toUpperCase();

      const booking = {
        id: this.movie.id,
        title: this.movie.title,
        image: this.movie.image,
        price: this.movie.price,
        quantity: this.quantity,
        showtime: this.selectedTime,
        total: this.totalPrice,
        bookingReference: this.bookingReference,
        paymentStatus: "Pending",
      };

      localStorage.setItem("bookedMovie", JSON.stringify(booking));

      this.message = "";
      this.showTicket = true;
    },

    printTicket() {
      window.print();
    },
  },
};
</script>

<style scoped>
.moviein-flex-item2 h2,
.moviein-flex-item2 h3,
.moviein-flex-item2 p,
.moviein-flex-item2 label {
  margin-bottom: 15px;
}

.moviein-flex-item2 .price-tag {
  display: block;
  width: 100%;
  margin: 0 0 20px;
  text-align: left;
}

.times button {
  padding: 10px 15px;
  color: white;
  background-color: black;
  border: 1px solid white;
  cursor: pointer;
}

.times button.selected {
  color: black;
  background-color: white;
}

.ticket-total {
  margin-top: 20px;
  font-weight: bold;
}

.booking-message {
  margin-top: 15px;
  color: #ff0000;
}

.ticket-modal {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: rgba(0, 0, 0, 0.8);
  overflow-y: auto;
}

.printable-ticket {
  position: relative;
  width: min(100%, 750px);
  max-height: 90vh;
  margin: 0;
  padding: 30px;
  overflow-y: auto;
  color: black;
  background-color: white;
  border: 3px dashed black;
}

.close-ticket {
  position: absolute;
  top: 10px;
  right: 15px;
  width: 38px;
  height: 38px;
  color: white;
  background-color: black;
  border: none;
  border-radius: 50%;
  font-size: 25px;
  cursor: pointer;
}

.ticket-heading {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 2px solid black;
}

.ticket-heading img {
  width: 120px;
  height: auto;
}

.ticket-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 25px 0;
}

.ticket-details div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ticket-details span {
  color: #555;
}

.pending-status {
  color: #b36b00;
}

.ticket-note {
  padding: 15px;
  text-align: center;
  background-color: #fff3cd;
}

.ticket-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 25px;
}

.ticket-actions button {
  padding: 12px 20px;
  color: white;
  background-color: black;
  border: none;
  cursor: pointer;
}

@media screen and (max-width: 600px) {
  .ticket-heading,
  .ticket-actions {
    flex-direction: column;
  }

  .ticket-details {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
@media print {
  body * {
    visibility: hidden;
  }

  .ticket-modal {
    position: static;
    display: block;
    padding: 0;
    background: none;
    visibility: visible;
  }

  .printable-ticket,
  .printable-ticket * {
    visibility: visible;
  }

  .printable-ticket {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    max-height: none;
    margin: 0;
    overflow: visible;
    border: 2px dashed black;
  }

  .ticket-actions,
  .close-ticket {
    display: none;
  }
}
</style>