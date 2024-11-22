import { defineStore } from 'pinia';
import { reactive, watchEffect } from 'vue';

export const useStorePosts = defineStore('posts', () => {
  const posts = reactive(
    JSON.parse(localStorage.getItem('posts') ?? 'null') ?? [],
  );

  watchEffect(() => localStorage.setItem('posts', JSON.stringify(posts)));

  return { posts };
});
