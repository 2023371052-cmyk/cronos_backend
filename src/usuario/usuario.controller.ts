import { Controller, Get, Put, Patch, Param, Body, ParseIntPipe, Request, UseGuards } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UpdateAvatarDto } from './dto/update-avatar.dto';

// Si tienes un AuthGuard, descomenta esta línea y la de @UseGuards
// import { AuthGuard } from '@nestjs/passport';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get('perfil/:id')
  async obtenerPerfil(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioService.obtenerPerfil(id);
  }

  @Put('perfil/:id')
  async actualizarPerfil(
    @Param('id', ParseIntPipe) id: number,
    @Body() datosActualizar: any,
  ) {
    return this.usuarioService.actualizarPerfil(id, datosActualizar);
  }

  // 👇 NUEVO ENDPOINT PARA EL AVATAR
  // Si usas JWT, descomenta @UseGuards(AuthGuard('jwt')) y usa req.user.id
  @Patch('avatar/:id')
  async actualizarAvatar(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateAvatarDto,
  ) {
    return this.usuarioService.actualizarAvatar(id, body.id_avatar);
  }
}