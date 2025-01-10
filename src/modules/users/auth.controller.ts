import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import { LoginDto } from 'src/common/validators/login.dto';
import { UsersService } from './users.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly usersService: UsersService,
    ) {}

    @Post('login')
    @HttpCode(200)
    async login(@Body() body: LoginDto) {
        const user = await this.usersService.findOneByEmail(body.email);
        if (!user) {
            throw new UnauthorizedException('Invalid Credentials');
        }
        if (await this.authService.passwordIsEqual(body.password, user.password)) {
            return { token: await this.authService.generateToken({ userId: user.id }) };
        } else {
            throw new UnauthorizedException('Invalid Credentials');
        }
    }
}
