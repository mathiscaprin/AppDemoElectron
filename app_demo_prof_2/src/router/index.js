import { createRouter, createWebHashHistory } from "vue-router";
import Connexion from "../views/Connexion.vue";
import ListeArticle from "../views/ListeArticle.vue";
import Article from "../views/Article.vue";
import Inscription from "../views/Inscription.vue";
import ModifArticle from "../views/ModifArticle.vue";

const routes = [
  { path: "/ListeArticle", name: "ListeArticle", component: ListeArticle },
  { path: "/ProfilArticle", name: "ProfilArticle", component: Article },
  { path: "/", name: "Connexion", component: Connexion },
  { path: "/Inscription", name: "Inscription", component: Inscription },
  { path: "/ModifArticle", name: "ModifArticle", component: ModifArticle },
];

const router = createRouter({
  history: createWebHashHistory(), // important pour Electron (pas d'historique HTML5)
  routes,
});

export default router;
