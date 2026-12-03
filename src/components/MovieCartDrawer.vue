<template>
  <div
    v-if="isOpen"
    class="cart-overlay"
    @click.self="closeCart"
  >
    <aside class="cart-drawer">
      <div class="cart-header">
        <h2>Movie Cart</h2>

        <button
          type="button"
          class="close-cart"
          @click="closeCart"
        >
          × Close
        </button>
      </div>

      <p v-if="cartItems.length === 0" class="empty-cart">
        Your movie cart is empty.
      </p>

      <div v-else class="cart-content">
        <article
          v-for="(item, index) in cartItems"
          :key="`${item.id}-${item.showtime}-${index}`"
          class="cart-item"
        >
          <img :src="item.image" :alt="item.title" />

          <div class="cart-item-details">
            <h3>{{ item.title }}</h3>

            <p>Showtime: {{ item.showtime }}</p>

            <p>
              {{ item.quantity }} ×
              {{ formatPrice(item.price) }}
            </p>
          </div>

          <button
            type="button"
            class="remove-item"
            aria-label="Remove movie"
            @click="removeItem(index)"
          >
            ×
          </button>
        </article>

        <div class="cart-summary">
          <strong>Subtotal:</strong>
          <strong>{{ formatPrice(subtotal) }}</strong>
        </div>

        <div class="cart-actions">
          <button
            type="button"
            class="continue-button"
            @click="closeCart"
          >
            Continue Browsing
          </button>

          <button
            type="button"
            class="checkout-button"
            @click="goToCheckout"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>

<script>
export default {
  name: "MovieCartDrawer",

  data() {
    return {
      isOpen: false,
      cartItems: [],
    };
  },

  computed: {
    subtotal() {
      return this.cartItems.reduce((total, item) => {
        return total + item.price * item.quantity;
      }, 0);
    },
  },

  mounted() {
    this.loadCart();

    window.addEventListener(
      "open-movie-cart",
      this.openCart
    );

    window.addEventListener(
      "cart-updated",
      this.handleCartUpdated
    );
  },

  beforeUnmount() {
    window.removeEventListener(
      "open-movie-cart",
      this.openCart
    );

    window.removeEventListener(
      "cart-updated",
      this.handleCartUpdated
    );
  },

  methods: {
    formatPrice(amount) {
      return `₦${amount.toLocaleString()}`;
    },

    loadCart() {
      const savedCart = localStorage.getItem("movieCart");

      this.cartItems = savedCart
        ? JSON.parse(savedCart)
        : [];
    },

    openCart() {
      this.loadCart();
      this.isOpen = true;
    },

    closeCart() {
      this.isOpen = false;
    },

    handleCartUpdated() {
      this.loadCart();
      this.isOpen = true;
    },

    removeItem(index) {
      this.cartItems.splice(index, 1);

      localStorage.setItem(
        "movieCart",
        JSON.stringify(this.cartItems)
      );
    },

    goToCheckout() {
      if (this.cartItems.length === 0) {
        return;
      }

      this.closeCart();
      this.$router.push("/checkout");
    },
  },
};
</script>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background-color: rgba(0, 0, 0, 0.7);
}

.cart-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: min(100%, 430px);
  height: 100%;
  padding: 25px;
  overflow-y: auto;
  color: #000;
  background-color: #fff;
  box-shadow: -5px 0 20px rgba(0, 0, 0, 0.3);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ccc;
}

.close-cart {
  color: #000;
  background: none;
  border: none;
  cursor: pointer;
}

.empty-cart {
  margin-top: 40px;
  text-align: center;
}

.cart-item {
  position: relative;
  display: grid;
  grid-template-columns: 85px 1fr 30px;
  gap: 15px;
  padding: 20px 0;
  border-bottom: 1px solid #ddd;
}

.cart-item img {
  width: 85px;
  height: 110px;
  object-fit: cover;
}

.cart-item-details h3,
.cart-item-details p {
  margin-bottom: 8px;
}

.remove-item {
  align-self: start;
  color: #000;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
}

.cart-summary {
  display: flex;
  justify-content: space-between;
  padding: 25px 0;
  font-size: 20px;
}

.cart-actions {
  display: grid;
  gap: 12px;
}

.cart-actions button {
  padding: 14px 20px;
  cursor: pointer;
}

.continue-button {
  color: #000;
  background-color: #fff;
  border: 2px solid #000;
}

.checkout-button {
  color: #fff;
  background-color: #000;
  border: 2px solid #000;
}

@media screen and (max-width: 480px) {
  .cart-drawer {
    width: 100%;
  }
}
</style>