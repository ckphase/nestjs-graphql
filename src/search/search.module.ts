import { Module } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchResolver } from './search.resolver';
import { AuthorsModule } from 'src/authors/authors.module';
import { PostsModule } from 'src/posts/posts.module';

@Module({
  imports: [AuthorsModule, PostsModule],
  providers: [SearchService, SearchResolver, SearchResolver],
})
export class SearchModule {}
