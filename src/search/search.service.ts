import { Injectable } from '@nestjs/common';
import { AuthorsService } from 'src/authors/authors.service';
import { PostsService } from 'src/posts/posts.service';

@Injectable()
export class SearchService {
  constructor(
    private authorsService: AuthorsService,
    private postsService: PostsService,
  ) {}

  search(term: string) {
    const result = [];

    const authors = this.authorsService.search(term);
    // const posts = this.postsService.search(term);

    result.push(...authors);
    return result;
  }
}
