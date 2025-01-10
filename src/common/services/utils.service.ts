import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';

export class UtilsService<T, T2> {
    private repository: Repository<T>;
    constructor(repository: Repository<T>) {
        this.repository = repository;
    }
    async updateEntity(dto: T2) {
        const props: Record<string, any> = {};
        for (const key in Object.keys(dto)) {
            if (dto[key] !== undefined) {
                props[key] = dto[key];
            }
        }

        if (Object.keys(props).length === 0) {
            throw new BadRequestException('No data to update');
        }

        await this.repository.createQueryBuilder().update().set(props).execute();
    }
}
