import Main from '@/pages/Main.vue';
import PostEditView from '@/pages/PostEditView.vue';
import PostNew from '@/pages/PostNew.vue';
import PostView from '@/pages/PostView.vue';
import PostViewView from '@/pages/PostViewView.vue';
import TestingPage from '@/pages/TestingPage.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: Main,
    },
    {
      path: '/new',
      component: PostNew,
      props: true,
    },
    {
      path: '/:postId',
      component: PostView,
      children: [
        { path: '', component: PostViewView, props: true },
        { path: 'edit', component: PostEditView },
        { path: 'new', component: PostNew, props: true },
      ],
    },
    // TODO: удалить страничку для тестов, когда проект будет завершен
    {
      path: '/testingPage',
      component: TestingPage,
    },
  ],
});

export default router;
