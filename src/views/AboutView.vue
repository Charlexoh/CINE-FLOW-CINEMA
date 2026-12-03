<template>
  <div>
    <AppNavbar />

    <div class="movie-header">
      <div class="movie-text">
        <h1>ABOUT US</h1>
      </div>
    </div>

    <div class="bckg">
      <img
        class="bckg-img"
        src="@/assets/images/about-us.png"
        alt="About Cine Flow"
      />
    </div>

    <section class="about-sect">
      <div class="mission">
        <span class="about-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3" />
            <path d="m16 8 4-4M18 4h2v2" />
          </svg>
        </span>
        <h2>OUR MISSION</h2>

        <p>
          To be the ultimate entertainment ecosystem where cinema meets
          hospitality, offering tailored, world-class movie experiences that
          are accessible to every family budget and elevated for every special
          occasion.
        </p>
      </div>

      <div class="vision">
        <span class="about-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v3M12 20v3M1 12h3M20 12h3" />
          </svg>
        </span>
        <h2>OUR VISION</h2>

        <p>
          To be the ultimate destination for storytelling, where cutting-edge
          technology and community come together to inspire, connect and
          elevate every moviegoer's experience.
        </p>
      </div>

      <div class="aim">
        <span class="about-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3" />
            <path d="m16 8 4-4M18 4h2v2" />
          </svg>
        </span>
        <h2>OUR AIM</h2>

        <p>
          Experience the magic of the big screen, where state-of-the-art
          technology meets ultimate comfort to turn every movie night into an
          unforgettable shared adventure.
        </p>
      </div>
    </section>

    <section class="values">
      <div class="moral-width">
        <span class="about-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
            <path d="M12 8v6M9 11h6" />
          </svg>
        </span>
        <h2>Our Values</h2>

        <p>
          Our story is one of continuous growth and evolution. We started as a
          small team with big dreams, determined to transform the movie-going
          experience in Nigeria.
        </p>
      </div>

      <div class="morals-width">
        <div class="morals">
          <div>
            <span class="about-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
            </span>
            <h3>Trust</h3>
            <p>Trust is the cornerstone of every successful transaction.</p>
          </div>

          <div>
            <span class="about-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 18h16M6 18V8h12v10M4 8h16M8 5h8" />
                <path d="M9 12h6M9 15h6" />
              </svg>
            </span>
            <h3>Excellence</h3>
            <p>
              We set the bar high for ourselves, from the movies we list to the
              services we provide.
            </p>
          </div>

          <div>
            <span class="about-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 20V4M5 7h14M5 7l-3 5h6L5 7ZM19 7l-3 5h6l-3-5Z" />
                <path d="M8 20h8" />
              </svg>
            </span>
            <h3>Our Commitment</h3>
            <p>
              We are dedicated to providing the highest level of service and
              professionalism.
            </p>
          </div>

          <div>
            <span class="about-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
                <path d="m8 13 2 2 5-5" />
              </svg>
            </span>
            <h3>Client Satisfaction</h3>
            <p>
              Your satisfaction is our top priority, and everyone is welcome.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="reviews">
      <div class="reviews-width">
        <h3>SUCCESSFUL MOVIES</h3>
        <h3>1000+</h3>
      </div>

      <div class="reviews-width">
        <h3>CLIENT REVIEWS</h3>
        <h3>3000+</h3>
      </div>

      <div class="reviews-width">
        <h3>HAPPY CLIENTS</h3>
        <h3>10,000+</h3>
      </div>

      <div class="reviews-width">
        <h3>AWARDS</h3>
        <h3>75</h3>
      </div>
    </section>

    <div class="block-busters">
      <h2 class="block-busters-text">MEET OUR TEAM</h2>
    </div>

    <section class="team-section">
      <div class="team-container">
        <div
          v-for="member in teamMembers"
          :key="member.id"
          class="team-card"
        >
          <div class="team-image">
            <img :src="member.image" :alt="member.role" />
          </div>

          <h2>{{ member.name }}</h2>
          <span class="role">{{ member.role }}</span>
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
  name: "AboutView",

  components: {
    AppNavbar,
  },

  data() {
    return {
      teamMembers: [
        {
          id: 1,
          //name: "Uchendu Charles",
          role: "Manager",
          image: require("@/assets/images/Ceo_Image.jpg"),
        },
        {
          id: 2,
          //name: "Okoroafor Godwin",
          role: "Chief Executive Officer",
          image: require("@/assets/images/image1.jpg"),
        },
        {
          id: 3,
          //name: "Uchendu Juliet",
          role: "Chief Financial Officer",
          image: require("@/assets/images/Juliet.jpg"),
        },
        {
          id: 4,
          //name: "Okoroafor Chinonso",
          role: "Lead Data Analyst",
          image: require("@/assets/images/image2.jpg"),
        },
      ],
    };
  },
};
</script>