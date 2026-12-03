import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import "./assets/styles/movie.css";
import "./assets/styles/movie-responsive.css";

createApp(App).use(router).mount("#app");