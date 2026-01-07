import { Args, Query, Resolver } from '@nestjs/graphql';
import { SearchService } from './search.service';

@Resolver()
export class SearchResolver {
  constructor(private searchService: SearchService) {}

  @Query()
  async search(@Args('term') term: string) {
    return this.searchService.search(term);
  }
}
