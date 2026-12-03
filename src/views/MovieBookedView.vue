<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>MOVIES BOOKED INFORMATION</h1>
      </div>
    </div>

    <main class="booking-page">
      <div v-if="booking" class="booking-table-wrapper">
        <table class="book-bar">
          <thead class="booked-list">
            <tr>
              <th colspan="2">Movie Name & Details</th>
              <th>Showtime</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Remove</th>
            </tr>
          </thead>

          <tbody class="bookbg">
            <tr>
              <td>
                <img
                  class="book-img"
                  :src="booking.image"
                  :alt="booking.title"
                />
              </td>

              <td>
                <h3>{{ booking.title }}</h3>
                <p>Your selected movie ticket.</p>
              </td>

              <td>{{ booking.showtime }}</td>

              <td>
                <input
                  v-model.number="booking.quantity"
                  class="qty"
                  type="number"
                  min="1"
                  max="10"
                />
              </td>

              <td class="price">
                {{ formatPrice(booking.price) }}
              </td>

              <td class="total">
                {{ formatPrice(subtotal) }}
              </td>

              <td>
                <button
                  class="deletebtn"
                  type="button"
                  @click="removeBooking"
                >
                  X
                </button>
              </td>
            </tr>

            <tr>
              <td class="pcode" colspan="4">
                <h4>Promo Code</h4>

                <input
                  v-model.trim="promoCode"
                  type="text"
                  placeholder="Enter CINE20"
                />

                <button type="button" @click="applyPromoCode">
                  Apply
                </button>

                <p v-if="promoMessage">
                  {{ promoMessage }}
                </p>
              </td>

              <td class="center">
                <h4>Discount</h4>
                <p>{{ formatPrice(discount) }}</p>
              </td>

              <td class="center" colspan="2">
                <h4>Total Price</h4>
                <p>{{ formatPrice(grandTotal) }}</p>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="booking-actions">
          <button
            class="buy-ticket-btn"
            type="button"
            @click="$router.push('/movies')"
          >
            Back to Movie Page
          </button>

          <button
            class="checkout_button buy-ticket-btn movie-booked-action"
            type="button"
            @click="proceedToCheckout"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      <div v-else class="empty-booking">
        <h2>No movie has been booked yet.</h2>

        <button
          class="buy-ticket-btn"
          type="button"
          @click="$router.push('/movies')"
        >
          View Movies
        </button>
      </div>
    </main>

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
  name: "MovieBookedView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      booking: null,
      promoCode: "",
      discountRate: 0,
      promoMessage: "",
    };
  },

  computed: {
    subtotal() {
      if (!this.booking) {
        return 0;
      }

      return this.booking.price * this.booking.quantity;
    },

    discount() {
      return this.subtotal * this.discountRate;
    },

    grandTotal() {
      return this.subtotal - this.discount;
    },

  },

  created() {
    const savedBooking = localStorage.getItem("bookedMovie");

    if (savedBooking) {
      this.booking = JSON.parse(savedBooking);
    }
  },

  methods: {
    formatPrice(amount) {
      return `₦${amount.toLocaleString()}`;
    },

    applyPromoCode() {
      if (this.promoCode.toUpperCase() === "CINE20") {
        this.discountRate = 0.2;
        this.promoMessage = "20% discount applied.";
      } else {
        this.discountRate = 0;
        this.promoMessage = "Invalid promo code.";
      }
    },

    removeBooking() {
      localStorage.removeItem("bookedMovie");
      this.booking = null;
    },

    proceedToCheckout() {
      this.booking.total = this.grandTotal;
      this.booking.discountRate = this.discountRate;

      localStorage.setItem(
        "checkoutTotal",
        this.grandTotal.toString()
      );

      localStorage.setItem(
        "bookedMovie",
        JSON.stringify(this.booking)
      );

      this.$router.push("/checkout");
    },
  },
};
</script>

<style scoped src="../assets/styles/book.css"></style>

<style scoped>
.booking-page {
  padding: 30px 20px;
}

.booking-table-wrapper {
  overflow-x: auto;
}

.book-bar {
  width: 100%;
}

.seat-selection {
  margin-top: 25px;
  padding: 24px;
  color: #fff;
  background: #141313;
  border-radius: 8px;
  text-align: center;
}

.seat-selection h2 {
  margin-bottom: 8px;
}

.seat-selection p {
  margin-bottom: 18px;
}

.seat-grid {
  display: grid;
  grid-template-columns: repeat(8, minmax(36px, 48px));
  justify-content: center;
  gap: 10px;
}

.seat-button {
  aspect-ratio: 1;
  border: 1px solid #fff;
  border-radius: 5px;
  background: #000;
  color: #fff;
  cursor: pointer;
  font-weight: 700;
}

.seat-button:hover,
.seat-button.selected {
  background: #e50914;
  border-color: #e50914;
}

.seat-message {
  margin-top: 18px;
  color: #ff8a8a;
  font-weight: 700;
}

.booking-actions {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 25px 0;
}

.pcode button {
  padding: 10px 18px;
  cursor: pointer;
}

.empty-booking {
  padding: 80px 20px;
  text-align: center;
}

@media screen and (max-width: 768px) {
  .seat-grid {
    grid-template-columns: repeat(4, minmax(42px, 52px));
  }

  .booking-actions {
    flex-direction: column;
  }

  .booking-actions button {
    width: 100%;
  }
}
</style>