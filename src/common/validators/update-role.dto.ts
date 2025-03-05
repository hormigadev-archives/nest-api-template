import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, Length } from 'class-validator';

export class UpdateRoleDto {
    @ApiProperty({
        description: 'El nombre del rol.',
        type: String,
        required: false,
        example: 'Usuario',
    })
    @IsOptional()
    @IsString({ message: 'El nombre del rol debe ser un string válido.' })
    @Length(3, 100, { message: 'El nombre del rol debe tener entre 3 y 100 caracteres.' })
    readonly name?: string;

    @ApiProperty({
        description: 'Los permisos del rol.',
        type: Number,
        required: false,
        example: 4,
    })
    @IsOptional()
    @IsNumber(
        { maxDecimalPlaces: 0 },
        { message: 'Los permisos deben ser un numero entero válido.' },
    )
    readonly permissions?: number;
}
