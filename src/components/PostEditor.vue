<script setup lang="ts">
  import { Post } from '@/models/post';
  import { ref, watch } from 'vue';
  import VButton from './VButton.vue';
  import VInput from './VInput.vue';
  import VTextArea from './VTextArea.vue';

  const emit = defineEmits<{
    cancel: [];
    save: [post: Post];
  }>();

  const { parentPostId } = defineProps<{ parentPostId?: string }>();

  function cancel() {
    emit('cancel');
  }

  function save() {
    savedPost.value = newPost.value;
    emit('save', newPost.value);
  }

  const newPost = ref(
    new Post({ name: '', text: '', parentPostId, isRead: false }),
  );

  const savedPost = defineModel<Post>();

  watch(
    savedPost,
    savedPost => {
      if (!savedPost) return;
      newPost.value = Post.clone(savedPost);
    },
    { immediate: true },
  );
</script>

<template>
  <VInput
    v-model="newPost.name"
    placeholder="Введите заголовок поста"
  />
  <VTextArea
    v-model="newPost.text"
    placeholder="Введите текст поста"
    class="mb-3 mt-1"
  />
  <VButton @click="save">Сохранить</VButton>
  <VButton @click="cancel">Отмена</VButton>
</template>

<style lang="scss"></style>
