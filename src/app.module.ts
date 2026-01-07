import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
// import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { AuthorsModule } from './authors/authors.module';
import { PostsModule } from './posts/posts.module';
import { PubsubModule } from './pubsub/pubsub.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      // installSubscriptionHandlers: true,
      subscriptions: {
        'graphql-ws': true,
        // 'subscriptions-transport-ws': true,
      },
      typePaths: ['./**/*.graphql'],
      // playground: false,
      // plugins: [ApolloServerPluginLandingPageLocalDefault()],
    }),
    AuthorsModule,
    PostsModule,
    PubsubModule,
    SearchModule,
  ],
})
export class AppModule {}
