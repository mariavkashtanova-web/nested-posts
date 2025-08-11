<script setup lang="ts">
  import { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import PostList from './PostList.vue';

  const { post } = defineProps<{
    post: Post;
  }>();

  const { deletePost } = useStorePosts();

  function cutText(text: string): string {
    if (text.length <= 200) return text;
    return text.slice(0, 200) + '…';
  }
</script>

<template>
  <li class="relative">
    <p
      :class="{
        'before:block before:absolute before:size-5 before:top-[3px] before:-left-5  before:bg-[url(/caret.svg)]':
          post.childPostIds.size,
      }"
      @click="$router.push(`/${post.id}`)"
    >
      {{ post.name }}
    </p>
    <PostList
      v-if="post.childPostIds.size"
      :post-ids="post.childPostIds"
    />
  </li>
</template>

<style lang="scss"></style>
