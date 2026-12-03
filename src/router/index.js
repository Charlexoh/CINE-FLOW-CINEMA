import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import MoviesView from "../views/MoviesView.vue";
import AboutView from "../views/AboutView.vue";
import ContactView from "../views/ContactView.vue";
import ShowtimeView from "../views/ShowtimeView.vue";
import CheckoutView from "../views/CheckoutView.vue";
import MovieInfo1View from "../views/MovieInfo1View.vue";
import MovieInfo2View from "../views/MovieInfo2View.vue";
import MovieInfo3View from "../views/MovieInfo3View.vue";
import MovieInfo4View from "../views/MovieInfo4View.vue";
import MovieInfo5View from "../views/MovieInfo5View.vue";
import MovieInfo6View from "../views/MovieInfo6View.vue";
import MovieBookedView from "../views/MovieBookedView.vue";
import PaymentSuccessfulView from "../views/PaymentSuccessfulView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/movies",
    name: "movies",
    component: MoviesView,
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
  },
  {
    path: "/showtime",
    name: "showtime",
    component: ShowtimeView,
  },
  {
    path: "/contact",
    name: "contact",
    component: ContactView,
  },
  {
  path: "/checkout",
  name: "checkout",
  component: CheckoutView,
 },
 {
  path: "/movies-booked",
  name: "movies-booked",
  component: MovieBookedView,
 },
 {
  path: "/movie/1",
  name: "movie-info-1",
  component: MovieInfo1View,
 },
 {
  path: "/movie/2",
  name: "movie-info-2",
  component: MovieInfo2View,
 },
 {
  path: "/movie/3",
  name: "movie-info-3",
  component: MovieInfo3View,
 },
 {
  path: "/movie/4",
  name: "movie-info-4",
  component: MovieInfo4View,
 },
 {
  path: "/movie/5",
  name: "movie-info-5",
  component: MovieInfo5View,
 },
 {
  path: "/movie/6",
  name: "movie-info-6",
  component: MovieInfo6View,
 },
 {
  path: "/payment-successful",
  name: "payment-successful",
  component: PaymentSuccessfulView,
},
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;