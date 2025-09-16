import { createRouter, createWebHistory } from 'vue-router';
import Home from './pages/HomePage.vue';
import Pets from './pages/Pets.vue';
import Adopt from './pages/Adopt.vue';
import notFound from './pages/notFound.vue'; // your way

const routes = [
  { path: '/', component: Home },
  { path: '/pets', component: Pets },
  { path: '/adopt', component: Adopt },
  { path: '/:pathMatch(.*)*', name: 'notFound', component: notFound },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
