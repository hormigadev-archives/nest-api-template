import { ApiProperty } from '@nestjs/swagger';
import {
    ArrayMinSize,
    ArrayNotEmpty,
    IsArray,
    IsEmail,
    IsInt,
    IsOptional,
    IsString,
    Matches,
} from 'class-validator';

export class UpdateUserDto {
    @ApiProperty({
        description: 'El nuevo nombre de usuario.',
        type: String,
        required: false,
        example: 'John Doe',
    })
    @IsOptional()
    @IsString({ message: 'El nombre de usuario debe ser un string válido.' })
    @Matches(/^[a-zA-Z0-9]$/, { message: 'El nombre de usuario debe ser alfanumérico.' })
    readonly name?: string;

    @ApiProperty({
        description: 'El nuevo correo electrónico del usuario.',
        type: String,
        required: false,
        example: 'example@example.com',
    })
    @IsOptional()
    @IsString({ message: 'El correo electrónico debe ser un string válido' })
    @IsEmail({}, { message: 'El correo electrónico debe ser válido.' })
    readonly email?: string;

    @ApiProperty({
        description: 'Lista de roles del usuario.',
        type: [Number],
        required: false,
        example: [1, 2, 3],
    })
    @IsOptional()
    @IsArray({ message: 'Los roles del usuario deben ser un array válido.' })
    @ArrayNotEmpty({ message: 'El array de roles no puede estar vacío.' })
    @ArrayMinSize(1, { message: 'El array debe contener al menos el id de 1 rol' })
    @IsInt({ each: true, message: 'Cada elemento del array debe ser un número entero.' })
    readonly roles?: number[];
}
