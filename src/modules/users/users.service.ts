import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationInterface } from 'src/common/interfaces/pagination.interface';
import { ServiceInterface } from 'src/common/interfaces/service.interface';
import { User } from 'src/common/models/user.entity';
import { UtilsService } from 'src/common/services/utils.service';
import { CreateUserDto } from 'src/common/validators/create-user.dto';
import { UpdateUserDto } from 'src/common/validators/update-user.dto';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService
    extends UtilsService<User, UpdateUserDto>
    implements ServiceInterface<User, CreateUserDto, UpdateUserDto>
{
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {
        super(usersRepository);
    }

    async findAll(pagination: PaginationInterface): Promise<User[]> {
        if (pagination.page < 1 || pagination.limit < 1) {
            throw new BadRequestException('Invalid pagination');
        }
        return await this.usersRepository.find({
            skip: (pagination.page - 1) * pagination.limit,
            take: pagination.limit,
        });
    }

    async findOne(id: number): Promise<User> {
        const user = await this.usersRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async findOneByEmail(email: string): Promise<User> {
        return await this.usersRepository.findOneBy({ email });
    }

    async existsUserByEmail(email: string): Promise<void> {
        const exists = !!(await this.findOneByEmail(email));
        if (exists) {
            throw new BadRequestException('User already exists');
        }
    }

    async create(dto: CreateUserDto): Promise<User> {
        await this.existsUserByEmail(dto.email);
        const user = new User();
        user.email = dto.email;
        user.password = dto.password;
        user.name = dto.name;
        return await this.usersRepository.save(user);
    }

    async update(id: number, dto: UpdateUserDto): Promise<void> {
        await this.findOne(id);
        await this.updateEntity(dto);
    }

    async delete(id: number): Promise<void> {
        await this.findOne(id);
        await this.usersRepository.delete(id);
    }
}
