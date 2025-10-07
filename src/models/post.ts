import { createId } from '@/utils/create-id';

export type RawPost = {
  id?: string;
  name: string;
  text: string;
  isRead: boolean;
  unreadChildPostAmount?: number;
  childPostIds?: string[];
  parentPostId?: string;
};

export class Post {
  public id: string;
  public name: string;
  public text: string;
  public isRead: boolean;
  public unreadChildPostAmount: number;
  public childPostIds: Set<string>;
  public parentPostId?: string;

  public constructor(data: RawPost) {
    this.id = data.id ?? createId();
    this.name = data.name;
    this.text = data.text;
    this.isRead = data.isRead;
    this.unreadChildPostAmount = data.unreadChildPostAmount ?? 0;
    this.childPostIds = new Set(data.childPostIds);
    this.parentPostId = data.parentPostId;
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
