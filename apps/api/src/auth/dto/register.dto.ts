import { IsEmail, IsIn, IsOptional, IsPhoneNumber, IsString, MinLength } from 'class-validator';
import type { UserRole } from '@food/types';

export const REGISTERABLE_ROLES: UserRole[] = [
  'CUSTOMER',
  'DELIVERY_PARTNER',
  'RESTAURANT_OWNER',
  'RESTAURANT_STAFF',
  'ADMIN',
];

export class RegisterDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsPhoneNumber()
  phone!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsIn(REGISTERABLE_ROLES)
  role!: UserRole;
}
