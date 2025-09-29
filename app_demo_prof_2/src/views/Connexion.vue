<!--UX/UI de la vue-->
<template>
  <h1>Connexion</h1>
  <form @submit.prevent="callApi">
    <div class="uk-margin">
      <input class="uk-input" type="email" placeholder="Email" />
    </div>
    <div class="uk-margin">
      <input class="uk-input" type="password" placeholder="Mot de passe" />
    </div>
    <button type="submit" class="uk-button uk-button-primary">
      Se connecter
    </button>
  </form>
    <button @click="PageInscrire">S'inscrire</button>
</template>

<!--Partie logique de la vue-->
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const articles = ref([]);
const router = useRouter();
async function callApi() {
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;
  const res = await fetch("http://localhost:3000/login", {
    method: "post",
    body: JSON.stringify({
      email: email,
      password: password,
    }),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
  const data = await res.json();
  if (data.code === "200") {
    alert("Connexion réussie");
    router.push({ name: "ListeArticle" });
  } else {
    alert("Erreur lors de la connexion : " + data.message);
  }
}

function PageInscrire() {
  router.push({ name: "Inscription" });
}
</script>
