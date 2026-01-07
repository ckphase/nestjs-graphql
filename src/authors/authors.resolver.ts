import {
  Args,
  Parent,
  Query,
  ResolveField,
  Resolver,
  Subscription,
} from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { AuthorsService } from './authors.service';
import { PostsService } from 'src/posts/posts.service';
import { Inject } from '@nestjs/common';

@Resolver('Author')
export class AuthorsResolver {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
    @Inject('PUB_SUB') private pubSub: PubSub,
  ) {}

  @Query()
  async authors() {
    return this.authorsService.findAll();
  }

  @Query()
  async author(@Args('id') id: number) {
    return this.authorsService.findOne(id);
  }

  @ResolveField()
  async posts(@Parent() author) {
    const { id } = author;
    return this.postsService.find({ authorId: id });
  }

  @Subscription('commentAdded')
  commentAdded() {
    return this.pubSub.asyncIterator('commentAdded');
  }
}
