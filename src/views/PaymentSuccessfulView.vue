<template>
  <div>
    <main class="payment-success-page">
      <section class="success-card">
        <img
          class="cinema-logo"
          :src="cinemaLogo"
          alt="CINE FLOW Cinema logo"
        />

        <h1>Payment Successful!</h1>

        <p>
          Your movie booking has been confirmed successfully.
        </p>

        <p v-if="customerName" class="customer-name">
          Purchased by:
          <strong>{{ customerName }}</strong>
        </p>

        <p v-if="bookingReference" class="booking-reference">
          Booking Reference:
          <strong>{{ bookingReference }}</strong>
        </p>

        <p v-if="amountPaid" class="amount-paid">
          Amount Paid:
          <strong>{{ formatPrice(amountPaid) }}</strong>
        </p>

        <div class="success-actions">
          <button type="button" class="print-button" @click="printConfirmation">
            Print Confirmation
          </button>

          <router-link to="/">
            <button type="button" class="home-button">
              Back to Homepage
            </button>
          </router-link>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import cinemaLogo from "../assets/images/Cinema Logo.png";

export default {
  name: "PaymentSuccessfulView",

  data() {
    return {
      bookingReference: "",
      customerName: "",
      amountPaid: 0,
      cinemaLogo,
    };
  },

  mounted() {
    this.customerName = localStorage.getItem("customerName") || "";
    this.amountPaid = Number(localStorage.getItem("amountPaid")) || 0;

    const savedBooking = localStorage.getItem("bookedMovie");

    if (savedBooking) {
      const booking = JSON.parse(savedBooking);
      this.bookingReference = booking.bookingReference || "";
    }
  },

  methods: {
    formatPrice(amount) {
      return `₦${Number(amount).toLocaleString()}`;
    },

    printConfirmation() {
      const printWindow = window.open(
        "",
        "_blank",
        "width=800,height=900"
      );

      if (!printWindow) {
        window.print();
        return;
      }

      const escapeHtml = (value) =>
        String(value)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#039;");

      printWindow.document.write(`
        <!doctype html>
        <html>
          <head>
            <title>CINE FLOW Payment Receipt</title>
            <style>
              @page { margin: 16mm; }
              * { box-sizing: border-box; }
              body {
                margin: 0;
                color: #000;
                font-family: Arial, sans-serif;
              }
              .receipt {
                max-width: 650px;
                margin: 0 auto;
                padding: 24px;
                text-align: center;
                border: 1px solid #d9d9d9;
                border-top: 4px solid #e50914;
              }
              .logo { width: 180px; margin-bottom: 12px; }
              h1 { margin: 0 0 14px; }
              p { margin: 0 0 18px; }
              .detail {
                display: flex;
                justify-content: space-between;
                gap: 20px;
                padding: 14px 0;
                border-top: 1px dashed #999;
                border-bottom: 1px dashed #999;
                text-align: left;
              }
              .paid {
                margin-top: 18px;
                color: #086b2f;
                font-weight: bold;
                letter-spacing: .12em;
              }
            </style>
          </head>
          <body>
            <main class="receipt">
              <img class="logo" src="${this.cinemaLogo}" alt="CINE FLOW Cinema logo">
              <h1>Payment Successful!</h1>
              <p>Your movie booking has been confirmed successfully.</p>
              <div class="detail">
                <span>Purchased by</span>
                <strong>${escapeHtml(this.customerName || "Not provided")}</strong>
              </div>
              <div class="detail">
                <span>Booking Reference</span>
                <strong>${escapeHtml(this.bookingReference || "Not provided")}</strong>
              </div>
              <div class="detail">
                <span>Amount Paid</span>
                <strong>${escapeHtml(this.formatPrice(this.amountPaid))}</strong>
              </div>
              <p class="paid">PAID</p>
            </main>
          </body>
        </html>
      `);

      printWindow.document.close();
      printWindow.addEventListener("load", () => {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      });
    },
  },
};
</script>

<style scoped>
.payment-success-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 75vh;
  padding: 30px 20px;
  background-color: #000;
}

.success-card {
  width: min(100%, 650px);
  padding: 40px 25px;
  text-align: center;
  color: #000;
  background-color: #fff;
  border-radius: 10px;
}

.success-card img {
  display: block;
  width: min(100%, 350px);
  height: auto;
  margin: 0 auto 20px;
}

.success-card .cinema-logo {
  width: min(100%, 220px);
  margin: 0 auto 10px;
}

.success-card h1 {
  margin-bottom: 15px;
}

.success-card p {
  margin-bottom: 20px;
}

.customer-name {
  padding: 12px;
  background-color: #f2f2f2;
}

.booking-reference {
  padding: 15px;
  background-color: #f2f2f2;
}

.amount-paid {
  padding: 15px;
  background-color: #f2f2f2;
}

.success-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.print-button,
.home-button {
  padding: 12px 25px;
  border: 2px solid #000;
  cursor: pointer;
}

.print-button {
  color: #fff;
  background-color: #e50914;
  border-color: #e50914;
}

.print-button:hover,
.print-button:focus-visible {
  background-color: #b20710;
  border-color: #b20710;
}

.home-button {
  color: #fff;
  background-color: #000;
}

.home-button:hover {
  color: #000;
  background-color: #fff;
}

@media print {
  @page {
    margin: 16mm;
  }

  .payment-success-page {
    display: block;
    min-height: auto;
    padding: 0;
    background: #fff;
  }

  .success-card {
    width: min(100%, 650px);
    margin: 0 auto;
    padding: 0;
    border: 1px solid #d9d9d9;
    border-radius: 0;
    box-shadow: none;
  }

  .success-card .cinema-logo {
    width: 180px;
  }

  .success-card h1,
  .success-card p {
    color: #000;
  }

  .booking-reference {
    border: 1px dashed #999;
  }

  .success-actions {
    display: none;
  }
}
</style>