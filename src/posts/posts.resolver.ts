import { Resolver, Query, Args, Mutation, Subscription } from '@nestjs/graphql';
import { PostsService } from './posts.service';
import { PubSub } from 'graphql-subscriptions';
import { Inject } from '@nestjs/common';

@Resolver()
export class PostsResolver {
  constructor(
    private postsService: PostsService,
    @Inject('PUB_SUB') private pubSub: PubSub,
  ) {}

  @Query()
  async posts() {
    return this.postsService.findAll();
  }

  @Mutation()
  async upvotePost(@Args('postId') postId: number) {
    const post = this.postsService.upvoteById({ id: postId });
    this.pubSub.publish('postUpvoted', { postUpvoted: post });
    return post;
  }

  @Subscription('postUpvoted')
  postUpvoted() {
    return this.pubSub.asyncIterator('postUpvoted');
  }
}
