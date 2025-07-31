import { createId } from '@/utils/create-id';
import { watch } from 'vue';

export type RawPost = {
  id?: string;
  name: string;
  text: string;
  childPostIds?: string[];
};

export class Post {
  public id: string;
  public name: string;
  public text: string;
  public childPostIds: Set<string>;

  public constructor(data: RawPost) {
    this.id = data.id ?? createId();
    this.name = data.name;
    this.text = data.text;
    this.childPostIds = new Set(data.childPostIds);
  }

  public static fromData(serializedPost: RawPost) {
    return new Post(serializedPost);
  }

  public static toData(postInstance: Post): RawPost {
    return {
      ...postInstance,
      childPostIds: [...postInstance.childPostIds],
    };
  }

  public static clone(post: Post): Post {
    return Post.fromData(Post.toData(post));
  }
}

const q: RawPost = { id: '', name: '', text: '', childPostIds: [] };

// new Post('', '', '', []);

watch(
  () => 3,
  () => {},
  {},
);

function w(config: {
  immediate: boolean;
  id?: string;
  q?: number;
  a?: number;
  b?: number;
  c?: number;
  d?: number;
}) {
  console.log({
    immediate: config.immediate,
    id: config.id ?? '',
    q,
  });
}

w({ immediate: true, id: 'as' });
w({ immediate: true, q: 23 });
w({ immediate: true, d: 23 });

function u(
  immediate: boolean,
  id = 'wef',
  q = 45,
  a = 23,
  b = 45,
  c = 45,
  d = 45,
) {
  console.log({
    immediate,
    id,
    q,
  });
}

u(true);
u(true, 'as');
u(true, undefined, 23);
u(true, undefined, undefined, undefined, undefined, undefined, 23);
