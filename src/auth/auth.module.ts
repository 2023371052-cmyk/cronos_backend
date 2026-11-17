import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Usuario } from './entities/usuario.entity';
import { Profesor } from '../profesor/entities/profesor.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import { JwtStrategy } from './jwt.strategy';
import { JWT_SECRET } from './jwt.constants';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario, Profesor, Estudiante]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      global: true,
      secret: JWT_SECRET,
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, PassportModule],
})
export class AuthModule {}