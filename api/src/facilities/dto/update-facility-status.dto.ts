import { IsEnum } from 'class-validator';
import { FacilityStatus } from '../../prisma/enums';

export class UpdateFacilityStatusDto {
  @IsEnum(FacilityStatus) status!: FacilityStatus;
}
