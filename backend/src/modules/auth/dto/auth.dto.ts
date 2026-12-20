import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty() @IsString() fullName: string;
  @ApiProperty() @IsEmail() email: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() phone?: string;
  @ApiProperty() @IsString() @MinLength(8) password: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() clinicId?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'dr.arjun@nexvora.clinic' })
  @IsString()
  identifier: string;

  @ApiProperty({ example: 'Nexvora@2026' })
  @IsString()
  password: string;
}

export class RefreshTokenDto {
  @ApiProperty() @IsString() refreshToken: string;
}

export class ForgotPasswordDto {
  @ApiProperty() @IsString() identifier: string;
}

export class VerifyOtpDto {
  @ApiProperty() @IsString() userId: string;
  @ApiProperty() @IsString() code: string;
  @ApiProperty({ default: 'PASSWORD_RESET' }) @IsString() purpose: string;
}

export class ResetPasswordDto {
  @ApiProperty() @IsString() userId: string;
  @ApiProperty() @IsString() code: string;
  @ApiProperty() @IsString() @MinLength(8) newPassword: string;
}

export class ChangePasswordDto {
  @ApiProperty() @IsString() currentPassword: string;
  @ApiProperty() @IsString() @MinLength(8) newPassword: string;
}
