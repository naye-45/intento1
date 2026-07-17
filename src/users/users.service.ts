import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prismaUser: PrismaService) {}

  create(createUserDto: CreateUserDto) {
    return this.prismaUser.user.create({ data: createUserDto });
  }

  findAll() {
    return this.prismaUser.user.findMany();
  }

  findOne(id: string) {
    return this.prismaUser.user.findUnique({
      where: { id },
    });
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return this.prismaUser.user.update({
      where: { id: id },
      data: updateUserDto,
    });
  }

  remove(id: string) {
    return this.prismaUser.user.delete({
      where: { id: id },
    });
  }
}
