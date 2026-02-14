import { ApiProperty } from '@nestjs/swagger'
import { IsArray, IsString } from 'class-validator'

export class AssignRoleDto {
  @ApiProperty({ example: ['role-uuid-1'] })
  @IsArray()
  @IsString({ each: true })
  roleIds: string[]
}
