import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateReorderDto {
  @IsInt() @Min(1) medicineId!: number;
  @IsInt() @Min(1) quantity!: number;
  @IsOptional() @IsInt() @Min(1) supplierId?: number;
  @IsOptional() @IsInt() @Min(1) facilityId?: number;
  @IsOptional() @IsString() note?: string;
}
