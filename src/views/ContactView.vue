<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>CONTACT US</h1>
      </div>
    </div>

    <main class="contact-table">
      <table>
        <tbody>
          <tr>
            <td class="map-section">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.8813264780288!2d3.3783949735043337!3d6.536668223013262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8d0843904b4f%3A0xb55bdc21d4f445b2!2sOgunbadejo%20St%2C%20Somolu%2C%20Lad-Lak%2FBariga%20102216%2C%20Lagos!5e0!3m2!1sen!2sng!4v1784231241749!5m2!1sen!2sng"
                width="500"
                height="450"
                style="border: 0"
                allowfullscreen
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                title="Cine Flow location"
              ></iframe>
            </td>

            <td class="form-section">
              <form @submit.prevent="submitForm">
                <div class="form-info">
                  <h3>We'd like to know you</h3>

                  <p>
                    Tell us your feedback. It helps us improve and provide a
                    better experience. It only takes a minute!
                  </p>

                  <label for="surname">SURNAME</label>
                  <input
                    id="surname"
                    v-model="form.surname"
                    type="text"
                    placeholder="Enter surname here"
                    required
                  />

                  <label for="firstName">FIRST NAME</label>
                  <input
                    id="firstName"
                    v-model="form.firstName"
                    type="text"
                    placeholder="Enter first name here"
                    required
                  />

                  <label for="middleName">MIDDLE NAME</label>
                  <input
                    id="middleName"
                    v-model="form.middleName"
                    type="text"
                    placeholder="Enter middle name here"
                  />

                  <label for="contactEmail">EMAIL</label>
                  <input
                    id="contactEmail"
                    v-model="form.email"
                    type="email"
                    placeholder="Enter email here"
                    required
                  />

                  <label for="contactMessage">MESSAGE</label>
                  <textarea
                    id="contactMessage"
                    v-model="form.message"
                    placeholder="Enter suggestions here"
                    rows="5"
                    required
                  ></textarea>

                  <button class="contact-submit" type="submit">
                    SUBMIT
                  </button>

                  <p v-if="successMessage" class="success-message">
                    {{ successMessage }}
                  </p>
                </div>
              </form>
            </td>
          </tr>
        </tbody>
      </table>
    </main>

    <section>
      <table class="social-table">
        <tbody>
          <tr>
            <td>
              <h3>Address</h3>
              <p>2, Ogunbadejo Street, Somolu, Lagos State.</p>
            </td>

            <td>
              <h3>WhatsApp number</h3>
              <p>08182772770</p>
            </td>

            <td>
              <h3>Call number</h3>
              <p>08148114869</p>
            </td>

            <td>
              <h3>Social Media</h3>

              <img
                class="social-media-logos"
                src="@/assets/images/Black_Ig (2).jpg"
                alt="Facebook"
              />

              <img
                class="social-media-logos"
                src="@/assets/images/Black_Ig (3).jpg"
                alt="Instagram"
              />

              <img
                class="social-media-logos"
                src="@/assets/images/Black_Ig (4).jpg"
                alt="Twitter"
              />

              <img
                class="social-media-logos"
                src="@/assets/images/Black_Ig (5).jpg"
                alt="LinkedIn"
              />
            </td>
          </tr>
        </tbody>
      </table>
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
  name: "ContactView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      form: {
        surname: "",
        firstName: "",
        middleName: "",
        email: "",
        message: "",
      },

      successMessage: "",
    };
  },

  methods: {
    submitForm() {
      this.successMessage = "Thank you! Your feedback has been submitted.";

      this.form = {
        firstName: "",
        surname: "",
        middleName: "",
        email: "",
        message: "",
      };
    },
  },
};
</script>

<style scoped src="../assets/styles/input.css"></style>

<style scoped>
.form-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 25px;
}

.form-info label {
  font-weight: bold;
}

.contact-submit {
  width: 120px;
  min-height: 42px;
  border: 1px solid black;
  background-color: white;
  cursor: pointer;
}

.contact-submit:hover {
  background-color: black;
  color: white;
}

.success-message {
  color: green;
  font-weight: bold;
}

.contact-table {
  width: 100%;
  padding: 30px;
}

.contact-table > table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
}

.map-section,
.form-section {
  width: 50%;
  vertical-align: top;
}

.map-section iframe {
  display: block;
  width: 100%;
  max-width: 100%;
}

.form-section {
  padding: 20px;
}

.form-info input,
.form-info textarea {
  width: 100%;
  max-width: 100%;
}

.form-info textarea {
  min-height: 120px;
  resize: vertical;
}

/* Prevent the Contact form from being cut off */

.contact-table,
.contact-table table,
.contact-table tbody,
.contact-table tr,
.map-section,
.form-section,
.form-section form,
.form-info {
  height: auto !important;
  min-height: 0;
  overflow: visible !important;
}

.form-section {
  padding: 30px !important;
}

.form-info {
  width: 100% !important;
  margin: 0 !important;
  padding: 25px !important;
}

.form-info input,
.form-info textarea {
  display: block;
  width: 100% !important;
  max-width: 100% !important;
}


@media screen and (max-width: 768px) {
  .contact-table {
    padding: 15px;
  }

  .contact-table > table,
  .contact-table tbody,
  .contact-table tr,
  .map-section,
  .form-section {
    display: block;
    width: 100%;
  }

  .map-section iframe {
    height: 500px;
  }

  .form-section {
    padding: 20px 0;
  }
}


@media screen and (max-width: 1024px) {
  .map-section,
  .form-section {
    display: block;
    width: 100% !important;
  }

  .form-section {
    padding: 20px !important;
  }
}

/* Align map and form at the same top position */

@media screen and (min-width: 769px) {
  .contact-table > table,
  .contact-table tbody {
    display: block;
    width: 100%;
  }

  .contact-table tr {
    display: grid !important;
    grid-template-columns: 1fr 1fr;
    align-items: start;
    width: 100%;
  }

  .map-section,
  .form-section {
    display: block !important;
    width: 100% !important;
    padding: 20px !important;
    margin: 0 !important;
  }

  .map-section iframe,
  .form-section form,
  .form-info {
    margin-top: 0 !important;
  }

  .form-info {
    padding-top: 0 !important;
  }

  .form-info h3 {
    margin-top: 0;
  }
}
</style>