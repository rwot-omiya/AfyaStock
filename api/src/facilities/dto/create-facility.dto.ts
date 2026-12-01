import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class CreateFacilityDto { @IsString() @IsNotEmpty() name!: string; @IsString() @IsNotEmpty() district!: string; @IsOptional() @IsString() address?: string; @IsOptional() @IsString() phone?: string; }
