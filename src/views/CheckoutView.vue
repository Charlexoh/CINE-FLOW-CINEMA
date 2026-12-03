<template>
  <div>
    <AppNavbar />

    <section class="movie-header">
      <div class="movie-text">
        <h1>CHECKOUT PAGE</h1>
      </div>
    </section>

    <form @submit.prevent="processPayment">
      <div class="checkout-container">
        <!-- Billing Address -->
        <div class="card">
          <h3>Billing Address</h3>

          <label for="firstName">First name</label>
          <input
            id="firstName"
            v-model.trim="billing.firstName"
            type="text"
            placeholder="First name"
            required
          />

          <label for="lastName">Last name</label>
          <input
            id="lastName"
            v-model.trim="billing.lastName"
            type="text"
            placeholder="Last name"
            required
          />

          <label for="billingEmail">Email Address</label>
          <input
            id="billingEmail"
            v-model.trim="billing.email"
            type="email"
            placeholder="Email"
            required
          />

          <label for="phone">Phone Number</label>
          <input
            id="phone"
            v-model.trim="billing.phone"
            type="tel"
            placeholder="Phone number"
            maxlength="11"
            required
          />

          <label for="address">Address</label>
          <textarea
            id="address"
            v-model.trim="billing.address"
            placeholder="Address"
            required
          ></textarea>

          <div class="row">
            <div>
              <label for="state">State</label>

              <select id="state" v-model="billing.state" required>
                <option disabled value="">-- Select State --</option>
                <option>Abia</option>
                <option>Adamawa</option>
                <option>Akwa Ibom</option>
                <option>Anambra</option>
                <option>Bauchi</option>
                <option>Bayelsa</option>
                <option>Benue</option>
                <option>Borno</option>
                <option>Cross River</option>
                <option>Delta</option>
                <option>Ebonyi</option>
                <option>Edo</option>
                <option>Ekiti</option>
                <option>Enugu</option>
                <option>Gombe</option>
                <option>Imo</option>
                <option>Jigawa</option>
                <option>Kaduna</option>
                <option>kano</option>
                <option>katsina</option>
                <option>Kebbi</option>
                <option>Kogi</option>
                <option>Kwara</option>
                <option>Lagos</option>
                <option>Nassarawa</option>
                <option>Niger</option>
                <option>Ogun</option>
                <option>Ondo</option>
                <option>Osun</option>
                <option>Oyo</option>
                <option>Plateau</option>
                <option>Rivers</option>
                <option>Sokoto</option>
                <option>Taraba</option>
                <option>Yobe</option>
                <option>Zamfara</option>

            </select>
            </div>

            <div>
              <label for="city">City</label>

              <select id="city" v-model="billing.city" required>
                <option disabled value="">-- Select City --</option>
                <option>Ikeja</option>
                <option>Lagos Island</option>
                <option>Ikorodu</option>
                <option>Epe</option>
                <option>Badagry</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Payment -->
        <div class="card">
          <h3>Payment</h3>
          <h4>Accepted Cards</h4>

          <div class="bank-cards">
            <img
              class="cards"
              src="@/assets/images/verve card.jpg"
              alt="Verve Card"
            />

            <img
              class="cards"
              src="@/assets/images/visa card.jpg"
              alt="Visa Card"
            />

            <img
              class="cards"
              src="@/assets/images/master card.jpg"
              alt="Mastercard"
            />

            <img
              class="cards"
              src="@/assets/images/American express.jpg"
              alt="American Express"
            />
          </div>

          <label for="cardName">Name on Card</label>
          <input
            id="cardName"
            v-model.trim="payment.cardName"
            type="text"
            placeholder="Enter the name on card"
            required
          />

          <label for="cardNumber">Card Number</label>
          <input
            id="cardNumber"
            v-model.trim="payment.cardNumber"
            type="text"
            inputmode="numeric"
            maxlength="19"
            placeholder="Enter card number"
            required
          />

          <div class="row">
            <div>
              <label for="expiry">Expiry Date</label>
              <input
                id="expiry"
                v-model="payment.expiry"
                type="month"
                required
              />
            </div>

            <div>
              <label for="cvv">CVV</label>
              <input
                id="cvv"
                v-model.trim="payment.cvv"
                type="password"
                inputmode="numeric"
                maxlength="3"
                placeholder="CVV"
                required
              />
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="card">
          <h3>Order Summary</h3>

          <div class="summary-row">
            <span>Sub Total</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>

          <div class="summary-row">
            <span>Tax</span>
            <strong>{{ formatPrice(tax) }}</strong>
          </div>

          <div class="summary-row">
            <span>Discount</span>
            <strong>-{{ formatPrice(discount) }}</strong>
          </div>

          <table>
            <tbody>
              <tr>
                <td>Sub Total</td>
                <td>{{ formatPrice(subtotal) }}</td>
              </tr>

              <tr>
                <td>Tax</td>
                <td>{{ formatPrice(tax) }}</td>
              </tr>

              <tr>
                <td>Discount</td>
                <td>-{{ formatPrice(discount) }}</td>
              </tr>

              <tr class="final-total">
                <td>Total Amount</td>
                <td>{{ formatPrice(overallTotal) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p v-if="paymentError" class="payment-message error-message">
        {{ paymentError }}
      </p>

      <p v-if="bookingReference" class="payment-message success-message">
        Payment successful! Booking reference: {{ bookingReference }}
      </p>

      <div class="payment-btn">
        <button type="submit">
          Proceed to Payment
        </button>
      </div>
    </form>

    <section class="newsletter">
      <h2>SUBSCRIBE TO OUR NEWSLETTER</h2>

      <h3>
        Stay up to date with our newsletter. Never miss an update.
      </h3>

      <div>
        <input
          v-model.trim="newsletterEmail"
          type="email"
          placeholder="Enter your email"
        />

        <button class="subscribe" type="button" @click="subscribe">
          SUBSCRIBE
        </button>
      </div>

      <p v-if="newsletterMessage">
        {{ newsletterMessage }}
      </p>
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
  name: "CheckoutView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      billing: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        state: "",
        city: "",
      },

      payment: {
        cardName: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
      },

      subtotal: 0,
      tax: 500,
      discountRate: 0,

      paymentError: "",
      bookingReference: "",

      newsletterEmail: "",
      newsletterMessage: "",
    };
  },

  computed: {
    discount() {
      return this.subtotal * this.discountRate;
    },

    overallTotal() {
      return this.subtotal + this.tax - this.discount;
    },

  },

  mounted() {
    const savedBooking = localStorage.getItem("bookedMovie");

    if (savedBooking) {
      const booking = JSON.parse(savedBooking);
      this.subtotal = booking.price * booking.quantity || 0;
      this.discountRate = booking.discountRate || 0;
    }
  },

  methods: {
    formatPrice(amount) {
      return `₦${amount.toLocaleString()}`;
    },

    processPayment() {
      this.paymentError = "";
      this.bookingReference = "";

      if (!/^\d{11}$/.test(this.billing.phone)) {
        this.paymentError =
          "Phone number must contain exactly 11 digits.";
        return;
      }

      const cleanCardNumber =
        this.payment.cardNumber.replace(/\s/g, "");

      if (!/^\d{16}$/.test(cleanCardNumber)) {
        this.paymentError =
          "Card number must contain exactly 16 digits.";
        return;
      }

      if (!/^\d{3}$/.test(this.payment.cvv)) {
        this.paymentError =
          "CVV must contain exactly 3 digits.";
        return;
      }

      this.bookingReference =
        "CF-" +
        Math.random().toString(36).substring(2, 10).toUpperCase();

      localStorage.setItem(
        "bookingReference",
        this.bookingReference
      );

      localStorage.setItem(
        "customerName",
        `${this.billing.firstName} ${this.billing.lastName}`
      );

      localStorage.setItem(
        "customerEmail",
        this.billing.email
      );

      localStorage.setItem(
        "amountPaid",
        this.overallTotal.toString()
      );

      const savedBooking = localStorage.getItem("bookedMovie");

      if (savedBooking) {
        const booking = JSON.parse(savedBooking);

        booking.bookingReference = this.bookingReference;
        booking.paymentStatus = "Paid";

        localStorage.setItem(
          "bookedMovie",
          JSON.stringify(booking)
        );
      }

      this.$router.push("/payment-successful");
    },

    subscribe() {
      if (!this.newsletterEmail) {
        this.newsletterMessage = "Please enter your email.";
        return;
      }

      this.newsletterMessage = "Subscription successful.";
      this.newsletterEmail = "";
    },
  },
};
</script>

<style scoped src="../assets/styles/checkout.css"></style>

<style scoped>
.summary-row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 12px 0;
}

.card table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}

.card table td {
  padding: 12px;
  border-bottom: 1px solid white;
}

.final-total {
  font-weight: bold;
}

.payment-message {
  margin: 20px auto;
  padding: 15px;
  width: min(90%, 700px);
  text-align: center;
  font-weight: bold;
}

.error-message {
  color: #ff0000;
  background-color: #ffe6e6;
}

.success-message {
  color: #086b2f;
  background-color: #000;
}
</style>