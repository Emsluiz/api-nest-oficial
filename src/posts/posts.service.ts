import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class PostsService {
  private posts: any[] = [];
  private idCounter = 1;

  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
  ) {}

  create(createPostDto: CreatePostDto) {
    this.usersService.findOne(createPostDto.userId);
    const newPost = { id: this.idCounter++, ...createPostDto };
    this.posts.push(newPost);
    return newPost;
  }

  findAll() {
    return this.posts;
  }

  findOne(id: number) {
    const post = this.posts.find(p => p.id === id);
    if (!post) throw new NotFoundException(`Post ${id} não encontrado`);
    return post;
  }

  findByUser(userId: number) {
    return this.posts.filter(post => post.userId === userId);
  }

  update(id: number, updatePostDto: Partial<CreatePostDto>) {
    const post = this.findOne(id);
    if (updatePostDto.userId) {
      this.usersService.findOne(updatePostDto.userId);
    }
    Object.assign(post, updatePostDto);
    return post;
  }

  remove(id: number) {
    this.findOne(id);
    this.posts = this.posts.filter(p => p.id !== id);
    return { message: `Post ${id} removido` };
  }
}
