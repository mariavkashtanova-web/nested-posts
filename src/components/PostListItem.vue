<script setup lang="ts">
  import { Post } from '@/models/post';
  import { useStorePosts } from '@/stores/store-posts';
  import { shallowRef } from 'vue';
  import PostList from './PostList.vue';
  import PostMenu from './PostMenu.vue';

  const { post } = defineProps<{
    post: Post;
  }>();

  // Здесь норм обрабатывать эмиты? Или надо в ответ на эмиты
  // передавать эмиты выше и выше, досверлившись до страницы?
  const { deletePost, notifyAboutChangingUnreadChildrenCount } =
    useStorePosts();

  function markUnread() {
    post.isRead = false;
  }

  // отмечаю конец куска, к которому относится вопрос выше

  const listExpanded = shallowRef(false);
</script>

<template>
  <li class="relative">
    <PostMenu
      @delete="deletePost(post)"
      @add-child="$router.push(`/${post.id}/new`)"
      @mark-unread="post.isRead = false"
    >
      <div
        class="px-4 py-1.5"
        :class="{
          'before:block before:absolute before:size-5 before:top-2 before:-left-5  before:bg-[url(/caret.svg)] before:transition before:duration-500 before:ease-linear':
            post.childPostIds.size,
          'before:rotate-[0.25turn] ': listExpanded,
          'before:opacity-30': false,
        }"
        @click.self="listExpanded = !listExpanded"
      >
        <div
          :class="{ 'opacity-30': post.isRead }"
          @click="$router.push(`/${post.id}`)"
        >
          {{ post.name }}
        </div>
      </div></PostMenu
    >
    <PostList
      v-if="post.childPostIds.size"
      :post-ids="post.childPostIds"
      :is-collapsed="!listExpanded"
    />
  </li>
</template>

<style lang="scss"></style>
