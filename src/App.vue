<script setup lang="ts">
  import { useStorePosts } from '@/stores/posts';

  const storePosts = useStorePosts();
  const posts = storePosts.posts;
</script>

<template>
  <div>
    <button @click="posts.push(Math.random())">Add</button>
  </div>
  {{ posts }}
</template>

<style lang="scss"></style>
