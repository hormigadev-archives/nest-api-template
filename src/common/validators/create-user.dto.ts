import { ApiProperty } from '@nestjs/swagger';
import {
    IsNotEmpty,
    IsString,
    IsEmail,
    Matches,
    IsArray,
    ArrayNotEmpty,
    ArrayMinSize,
    IsInt,
} from 'class-validator';

export class CreateUserDto {
    @ApiProperty({
        description: 'El nombre de usuario.',
        type: String,
        example: 'John Doe',
    })
    @IsNotEmpty({ message: 'El nombre de usuario es obligatorio.' })
    @IsString({ message: 'El nombre de usuario debe ser un string válido.' })
    readonly name: string;

    @ApiProperty({
        description: 'El correo electrónico.',
        type: String,
        example: 'example@example.com',
    })
    @IsNotEmpty({ message: 'El correo electrónico es obligatorio.' })
    @IsEmail({}, { message: 'El correo electrónico debe ser válido.' })
    readonly email: string;

    @ApiProperty({
        description: 'La contraseña del usuario.',
        type: String,
        example: '1Aa###Bb (No usar esta contraseña)',
    })
    @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
    @IsString({ message: 'La contraseña debe ser un string válido.' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!$%^&*()_+={}\[\]:;"'<>?,./|\\~-]).{8,}$/, {
        message:
            'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.',
    })
    readonly password: string;

    @ApiProperty({
        description: 'Lista de roles del usuario.',
        type: [Number],
        example: [1, 2, 3],
    })
    @IsNotEmpty({ message: 'Los roles del usuario son obligatorios.' })
    @IsArray({ message: 'Los roles del usuario deben ser un array válido.' })
    @ArrayNotEmpty({ message: 'El array de roles no puede estar vacío.' })
    @ArrayMinSize(1, { message: 'El array debe contener al menos el id de 1 rol' })
    @IsInt({ each: true, message: 'Cada elemento del array debe ser un número entero.' })
    readonly roles: number[];
}
