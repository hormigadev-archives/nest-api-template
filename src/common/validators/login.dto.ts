import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
    @ApiProperty({
        description: 'El correo electrónico del usuario.',
        type: String,
        example: 'example@example.com',
    })
    @IsNotEmpty({ message: 'El correo electrónico es obligatorio.' })
    @IsString({ message: 'El correo electrónico debe ser un string válido.' })
    readonly email: string;

    @ApiProperty({
        description: 'La contraseña del usuario.',
        type: String,
        example: '1Aa###Bb (No usar esta contraseña)',
    })
    @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
    @IsString({ message: 'La contraseña debe ser un string válido.' })
    readonly password: string;
}
