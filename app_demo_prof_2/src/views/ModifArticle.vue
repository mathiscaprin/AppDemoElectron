<template>
  <div>
    <h1>Article {{ article.title }}</h1>
    <form @submit.prevent="ModifierArticle(article)">
      <div class="uk-margin">
        <input
          class="title-input"
          type="text"
          placeholder="Titre"
          v-model="article.title"
        />
      </div>
      <div class="uk-margin">
        <input
          class="desc-input"
          type="text"
          placeholder="Description"
          v-model="article.desc"
        />
        <button type="submit" class="uk-button uk-button-primary">
          Enregistrer
        </button>
      </div>
    </form>
    <div>
      <button @click="SupprimerArticle(article)">
        Supprimer {{ article.title }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
onMounted(() => {
  fetchArticle();
});
const article = ref({});
const router = useRouter();
async function fetchArticle() {
  const res = await fetch(
    "http://localhost:3000/articles/" +
      router.currentRoute.value.query.articleId
  );
  const data = await res.json();
  article.value = data.data;
}

async function ModifierArticle() {

    const title = document.querySelector(".title-input").value;
    const desc = document.querySelector(".desc-input").value;
  const res = await fetch(
    "http://localhost:3000/articles/save",
    {
      method: "POST",
      body: JSON.stringify({
        id: router.currentRoute.value.query.articleId,
        title: title,
        desc: desc,
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );
  const data = await res.json();
  if (data.code === "200") {

    router.push({ name: "ListeArticle" });
  } else {
    alert("Erreur lors de la modification : " + data.message);
  }
}
</script>
