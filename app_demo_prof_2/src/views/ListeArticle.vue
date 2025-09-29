<template>
  <div>
    <h1>Liste des Articles</h1>
    <ul>
      <li v-for="article in articles" :key="article.id">
        <h2>{{ article.title }}</h2>
        <p>{{ article.desc }}</p>
        <button class="uk-button uk-button-primary" @click="openArticleProfil(article)">Profil</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
onMounted(() => {
  fetchArticles();
});
const articles = ref([]);
const router = useRouter();
async function fetchArticles() {
  const res = await fetch("http://localhost:3000/articles");
  const data = await res.json();
  articles.value = data.data;
}

function openArticleProfil(article) {
  router.push({ name: 'ProfilArticle', query: { articleId: article.id } });
}
</script>
