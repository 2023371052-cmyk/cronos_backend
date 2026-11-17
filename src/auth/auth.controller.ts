import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Request,
  HttpException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body()
    body: {
      correo_electronico: string;
      contrasena: string;
    },
  ) {
    try {
      return await this.authService.login(body);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { message: error.message || 'Error al procesar el login' },
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  @Post('validar-token')
  @HttpCode(HttpStatus.OK)
  async validarToken(@Body() body: { token: string }) {
    try {
      return await this.authService.validarToken(body.token);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { message: 'Token inválido o expirado' },
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  @Get('perfil')
  @UseGuards(AuthGuard('jwt'))
  async getPerfil(@Request() req) {
    return req.user;
  }
}