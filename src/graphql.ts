/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class Author {
  __typename?: 'Author';
  id: number;
  firstName?: Nullable<string>;
  lastName?: Nullable<string>;
  posts?: Nullable<Nullable<Post>[]>;
}

export abstract class IQuery {
  __typename?: 'IQuery';

  abstract authors():
    | Nullable<Nullable<Author>[]>
    | Promise<Nullable<Nullable<Author>[]>>;

  abstract author(id: number): Nullable<Author> | Promise<Nullable<Author>>;

  abstract posts():
    | Nullable<Nullable<Post>[]>
    | Promise<Nullable<Nullable<Post>[]>>;

  abstract search(term: string): SearchResult[] | Promise<SearchResult[]>;
}

export class Comment {
  __typename?: 'Comment';
  id?: Nullable<string>;
  content?: Nullable<string>;
}

export abstract class ISubscription {
  __typename?: 'ISubscription';

  abstract commentAdded(
    title: string,
  ): Nullable<Comment> | Promise<Nullable<Comment>>;

  abstract postUpvoted(): Nullable<Post> | Promise<Nullable<Post>>;
}

export class Post {
  __typename?: 'Post';
  id: number;
  authorId: number;
  title: string;
  votes?: Nullable<number>;
}

export abstract class IMutation {
  __typename?: 'IMutation';

  abstract upvotePost(postId: number): Nullable<Post> | Promise<Nullable<Post>>;
}

export type SearchResult = Author | Post;
type Nullable<T> = T | null;
