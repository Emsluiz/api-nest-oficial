import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PostsService } from '../posts/posts.service';

@Injectable()
export class UsersService {
  private users: any[] = [];
  private idCounter = 1;

  constructor(
    @Inject(forwardRef(() => PostsService))
    private readonly postsService: PostsService,
  ) {}

  create(createUserDto: CreateUserDto) {
    const newUser = { id: this.idCounter++, ...createUserDto };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users.map(user => ({
      ...user,
      posts: this.postsService.findByUser(user.id),
    }));
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException(`Usuário ${id} não encontrado`);
    return {
      ...user,
      posts: this.postsService.findByUser(id),
    };
  }

  update(id: number, updateUserDto: Partial<CreateUserDto>) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException(`Usuário ${id} não encontrado`);
    Object.assign(user, updateUserDto);
    return user;
  }

  remove(id: number) {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex === -1) throw new NotFoundException(`Usuário ${id} não encontrado`);
    this.users.splice(userIndex, 1);
    return { message: `Usuário ${id} removido` };
  }
}
