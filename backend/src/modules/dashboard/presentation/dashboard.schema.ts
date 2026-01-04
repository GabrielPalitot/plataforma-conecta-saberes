import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { IsDefined, IsUUID } from 'class-validator';

@Exclude()
export class AdminDashboardSummaryDto {
  @ApiProperty({
    example: 50,
    description: 'Total number of Courses in the platform',
  })
  @Expose()
  @IsDefined()
  totalCourses: number;

  @ApiProperty({
    example: 200,
    description: 'Total number of Disciplines in the platform',
  })
  @Expose()
  @IsDefined()
  totalDisciplines: number;

  @ApiProperty({
    example: 1500,
    description: 'Total number of Users in the platform',
  })
  @Expose()
  @IsDefined()
  totalUsers: number;

  @ApiProperty({
    example: 75,
    description: 'Total number of Active Collaboration Spaces in the platform',
  })
  @Expose()
  @IsDefined()
  totalActiveCollaborationSpaces: number;
}

@Exclude()
export class SummaryResponseDto {
  @ApiProperty({
    example: 5,
  })
  @Expose()
  @IsDefined()
  totalSpaces: number;

  @ApiProperty({
    example: 10,
  })
  @Expose()
  @IsDefined()
  studentsNumber: number;

  @ApiProperty({
    example: 3,
  })
  @Expose()
  @IsDefined()
  weekEventsNumber: number;
}

@Exclude()
export class UpComingEventResponseDto {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Math Exam',
  })
  @Expose()
  @IsDefined()
  eventTitle: string;

  @ApiProperty({
    example: '2023-10-01T12:00:00Z',
  })
  @Expose()
  @IsDefined()
  eventStartDate: Date;

  @ApiProperty({
    example: 'Calculus I Collaboration Space',
  })
  @Expose()
  @IsDefined()
  collaborationSpaceName: string;
}

@Exclude()
export class CardCollaborationSpaceResponseDto {
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
  })
  @Expose()
  @IsUUID()
  @IsDefined()
  id: string;

  @ApiProperty({
    example: 'Study Group for Math 101',
  })
  @Expose()
  @IsDefined()
  spaceName: string;

  @ApiProperty({
    example: 12,
  })
  @Expose()
  @IsDefined()
  membersCount: number;

  @ApiProperty({
    example: 34,
  })
  @Expose()
  @IsDefined()
  disciplineName: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  @IsDefined()
  courseName: string;

  @ApiProperty({
    type: UpComingEventResponseDto,
  })
  @Expose()
  @Type(() => UpComingEventResponseDto)
  @IsDefined()
  upComingEvent: UpComingEventResponseDto | null;
}

@Exclude()
export class DashboardResponseDto {
  @ApiProperty({
    type: SummaryResponseDto,
  })
  @Expose()
  @IsDefined()
  summary: SummaryResponseDto;

  @ApiProperty({
    type: [CardCollaborationSpaceResponseDto],
  })
  @Expose()
  @IsDefined()
  collaborationSpaces: CardCollaborationSpaceResponseDto[];

  @ApiProperty({
    type: [UpComingEventResponseDto],
  })
  @Expose()
  @IsDefined()
  upComingEvents: UpComingEventResponseDto[];
}
