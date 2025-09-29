<template>
  <div>
    <h1>Article</h1>
    <h2>{{ article.title }}</h2>
    <p>{{ article.desc }}</p>
    <div>
      <button @click="OuvrirArticleModif(article)">
        Modifier {{ article.title }}
      </button>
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

async function SupprimerArticle() {
  const res = await fetch(
    "http://localhost:3000/articles/" +
      router.currentRoute.value.query.articleId,
    {
      method: "DELETE",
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
    alert("Erreur lors de la suppression : " + data.message);
  }
}

function OuvrirArticleModif(article) {
  router.push({ name: "ModifArticle", query: { articleId: article.id } });
}
</script>
