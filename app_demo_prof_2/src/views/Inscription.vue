<!--UX/UI de la vue-->
<template>
  <h1>Inscription</h1>
  <form @submit.prevent="InscrireUser">
    <div class="uk-margin">
      <input class="email-input" type="email" placeholder="Email" />
    </div>
    <div class="uk-margin">
      <input
        class="password-input"
        type="password"
        placeholder="Mot de passe"
        key="password"
      />
    </div>
    <div class="uk-margin">
      <input
        class="confirm-input"
        type="password"
        placeholder="Confirmer le mot de passe"
        key="confirm"
      />
    </div>
    <div class="uk-margin">
      <input
        class="pseudo-input"
        type="text"
        placeholder="Pseudo"
        key="pseudo"
      />
    </div>
    <div class="uk-margin">
      <input class="ville-input" type="text" placeholder="Ville" key="ville" />
    </div>
    <div class="uk-margin">
      <input
        class="postal-input"
        type="text"
        placeholder="Code Postal"
        key="postal"
      />
    </div>
    <div class="uk-margin">
      <input
        class="telephone-input"
        type="telephone"
        placeholder="Téléphone"
        key="telephone"
      />
    </div>
    <button type="submit" class="uk-button uk-button-primary">
      S'inscrire
    </button>
  </form>
  <button @click="PageConnecter">Se connecter</button>
</template>

<!--Partie logique de la vue-->
<script setup>
import { ref } from "vue";
import router from "../router";

const articles = ref([]);

async function InscrireUser() {
  const email = document.querySelector(".email-input").value;
  const password = document.querySelector(".password-input").value;
  const confirm = document.querySelector(".confirm-input").value;
  const pseudo = document.querySelector(".pseudo-input").value;
  const ville = document.querySelector(".ville-input").value;
  const postal = document.querySelector(".postal-input").value;
  const telephone = document.querySelector(".telephone-input").value;
  const res = await fetch("http://localhost:3000/signup", {
    method: "post",
    body: JSON.stringify({
      email: email,
      password: password,
      passwordConfirm: confirm,
      city: ville,
      cityCode: postal,
      phone: telephone,
      pseudo: pseudo,
    }),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
  const data = await res.json();
  if (data.code === "200") {
    connecterUser();
  } else {
    alert("Erreur lors de l'inscription : " + data.message);
  }
}

async function connecterUser() {
  const email = document.querySelector(".email-input").value;
  const password = document.querySelector(".password-input").value;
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
}

function PageConnecter() {
  router.push({ name: "Connexion" });
}
</script>
