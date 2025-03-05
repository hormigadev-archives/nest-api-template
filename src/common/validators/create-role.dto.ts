import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Length } from 'class-validator';

export class CreateRoleDto {
    @ApiProperty({
        description: 'El nombre del rol.',
        type: String,
        example: 'Usuario',
    })
    @IsNotEmpty({ message: 'El nombre del rol es obligatorio.' })
    @IsString({ message: 'El nombre del rol debe ser un string válido.' })
    @Length(3, 100, { message: 'El nombre del rol debe tener entre 3 y 100 caracteres.' })
    readonly name: string;

    @ApiProperty({
        description: 'Los permisos del rol.',
        type: Number,
        example: 4,
    })
    @IsNotEmpty({ message: 'Los permisos son obligatorios.' })
    @IsNumber(
        { maxDecimalPlaces: 0 },
        { message: 'Los permisos deben ser un numero entero válido.' },
    )
    readonly permissions: number;
}
