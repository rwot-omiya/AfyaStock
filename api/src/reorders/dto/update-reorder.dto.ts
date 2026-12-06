import { IsEnum } from 'class-validator';
import { ReorderStatus } from '../../prisma/enums';

export class UpdateReorderDto {
  @IsEnum(ReorderStatus) status!: ReorderStatus;
}
