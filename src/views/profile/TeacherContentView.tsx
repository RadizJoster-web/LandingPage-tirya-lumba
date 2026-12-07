import React from 'react';
import { InstructorRegistrationSnapshot } from '@/types';
import { BlurredDashboard } from './BlurredDashboard';
import { StatusPendingSection } from './StatusPendingSection';
import { TeacherMetricsRow } from './TeacherMetricsRow';
import { TeacherScheduleCard } from './TeacherScheduleCard';
import { TeacherQualificationCard } from './TeacherQualificationCard';
import { TeacherContactCard } from './TeacherContactCard';

interface TeacherContentViewProps {
  snapshot: InstructorRegistrationSnapshot;
  email: string;
}

export const TeacherContentView: React.FC<TeacherContentViewProps> = ({
  snapshot,
  email,
}) => {
  const isPending = snapshot.status === 'PENDING';
  const isRejected = snapshot.status === 'REJECTED';
  const scheduleCount = snapshot.schedules?.length || snapshot.scheduleLabels?.length || 0;
  const activeStudents = snapshot.schedules?.reduce(
    (acc, cur) => acc + (cur.totalStudents ?? 0),
    0,
  ) || 0;

  return (
    <div className="space-y-5 flex-1">
      {isPending ? (
        <StatusPendingSection isStudent={false} />
      ) : isRejected ? (
        <BlurredDashboard message="Dasbor mengajar aktif setelah pendaftaran ulang disetujui oleh admin" />
      ) : (
        <>
          <TeacherMetricsRow
            scheduleCount={scheduleCount}
            activeStudents={activeStudents}
            experience={snapshot.experience}
            accreditation={snapshot.license}
          />
          <TeacherScheduleCard snapshot={snapshot} />
        </>
      )}

      <TeacherQualificationCard snapshot={snapshot} />
      <TeacherContactCard snapshot={snapshot} email={email} />
    </div>
  );
};
