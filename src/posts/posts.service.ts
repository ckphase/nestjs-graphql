import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  private posts = [
    {
      id: 1,
      authorId: 1,
      title: 'Post 1',
      votes: 2,
    },
    {
      id: 2,
      authorId: 1,
      title: 'Post 2',
      votes: 3,
    },
    {
      id: 3,
      authorId: 2,
      title: 'Post 3',
      votes: 4,
    },
  ];

  findAll() {
    return this.posts;
  }

  find({ authorId }: { authorId: number }) {
    return this.posts.filter((post) => post.authorId === authorId);
  }

  upvoteById({ id }: { id: number }) {
    const post = this.posts.find((post) => post.id === id);
    post.votes++;

    return post;
  }

  search(term: string) {
    return this.posts.filter((post) => post.title.includes(term.toLowerCase()));
  }
}
