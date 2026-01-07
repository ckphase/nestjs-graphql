import { ResolveField, Resolver } from '@nestjs/graphql';

@Resolver('SearchResult')
export class SearchResultResolver {
  @ResolveField()
  __resolveType(value) {
    if (value.title) {
      return 'Book';
    }
    if (value.firstName) {
      return 'Author';
    }
    return null;
  }
}
