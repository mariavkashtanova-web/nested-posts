import { useStoredMap, useStoredSet } from '@/composables/stored';
import { type RawPost, Post } from '@/models/post';
import { timeout } from '@/utils/async';
import { defineStore } from 'pinia';
import {
  type MaybeRefOrGetter,
  type Reactive,
  reactive,
  ref,
  toValue,
  watch,
} from 'vue';

export const useStorePosts = defineStore('posts', () => {
  const rootPostIds = useStoredSet<string>('root-post-ids');
  const rawPosts = useStoredMap<Map<string, RawPost>>('posts');

  const posts = ref(new Map<string, Post>());
  for (const [id, post] of rawPosts.value) {
    posts.value.set(id, Post.fromData(post));
  }

  watch(
    posts,
    newPosts => {
      rawPosts.value.clear();
      for (const [id, post] of newPosts) {
        rawPosts.value.set(id, Post.toData(post));
      }
    },
    { deep: true },
  );

  async function getPost(postId: string): Promise<Post> {
    await timeout(300 * Math.random());
    const post = posts.value.get(postId);

    if (!post) throw new Error(`Post with ID ${postId} not found`);

    return post;
  }

  function getPosts(postIds: Set<string>): Promise<Post[]> {
    const postIdArr = [...postIds];
    const promises = postIdArr.map(getPost);
    return Promise.all(promises);
  }

  function usePosts(ids: MaybeRefOrGetter<Set<string>>): Reactive<Post[]> {
    const posts = reactive<Post[]>([]);
    watch(
      () => toValue(ids),
      newIds => {
        getPosts(newIds).then(data => {
          posts.length = 0;
          posts.push(...data);
        });
      },
      { immediate: true, deep: true },
    );
    return posts;
  }

  async function notifyAboutChangingUnreadChildrenCount(
    action: 'increase' | 'decrease',
    post: Post,
  ): Promise<void> {
    if (!post.parentPostId) return;
    const parentPost = await getPost(post.parentPostId);
    if (action === 'increase') {
      ++parentPost.unreadChildPostAmount;
    } else {
      --parentPost.unreadChildPostAmount;
    }
    await notifyAboutChangingUnreadChildrenCount(action, parentPost);
  }

  async function isReadToggle(post: Post) {
    post.isRead = !post.isRead;
    notifyAboutChangingUnreadChildrenCount(
      post.isRead ? 'decrease' : 'increase',
      post,
    );
  }

  async function addPost(post: Post) {
    posts.value.set(post.id, post);
    const parentPost = post.parentPostId
      ? await getPost(post.parentPostId)
      : null;
    (parentPost?.childPostIds ?? rootPostIds.value).add(post.id);

    await notifyAboutChangingUnreadChildrenCount('increase', post);
  }

  async function deleteChildPosts(post: Post) {
    if (!post.childPostIds.size) return;

    const proximateChildren = await getPosts(post.childPostIds);
    proximateChildren.forEach(deleteChildPosts);
    post.childPostIds.forEach(id => posts.value.delete(id));
  }

  async function deletePost(post: Post) {
    deleteChildPosts(post);

    if (!post.isRead)
      await notifyAboutChangingUnreadChildrenCount('decrease', post);

    posts.value.delete(post.id);
    const parentPost = post.parentPostId
      ? await getPost(post.parentPostId)
      : null;
    (parentPost?.childPostIds ?? rootPostIds.value).delete(post.id);
  }

  return {
    rootPostIds,
    addPost,
    deletePost,
    usePosts,
    getPost,
    isReadToggle,
  };
});
