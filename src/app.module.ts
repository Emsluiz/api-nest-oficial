import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    UsersModule,
    PostsModule,
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'client'),
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
