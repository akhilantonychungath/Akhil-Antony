export type SpecimenVariant =
  | 'exam-analytics'
  | 'hostel-erp'
  | 'career-portal'
  | 'campus-wellness';

export function ProjectVisualSpecimen({ variant }: { variant: SpecimenVariant }) {
  if (variant === 'exam-analytics') {
    return (
      <div
        aria-label="ExamPulse online examination and analytics web application interface preview"
        className="w-full h-full bg-gradient-to-br from-[#F4F7FA] via-[#ECF1F6] to-[#E1E8F0] p-5 flex flex-col justify-between select-none"
      >
        <div className="flex items-center justify-between border-b border-[#D5DDE6] pb-2.5">
          <div>
            <p className="text-[10px] font-semibold text-[#FF014F]">ExamPulse Portal</p>
            <p className="text-[13px] font-bold text-[#1E2125]">Data Structures Mock #04</p>
          </div>
          <span className="text-[11px] font-bold text-[#1E2125] tabular-nums bg-white px-2.5 py-1 rounded-md shadow-xs">
            42:18 left
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 my-2.5">
          <div className="col-span-7 bg-white rounded-lg p-3 shadow-[0_2px_8px_rgba(30,33,37,0.05)]">
            <p className="text-[10px] font-semibold text-[#64707D]">Topic Accuracy</p>
            <div className="mt-2.5 space-y-2">
              {[
                { label: 'Trees & Graphs', pct: 92 },
                { label: 'Dynamic Prog.', pct: 78 },
                { label: 'SQL Queries', pct: 88 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-[10px] font-semibold text-[#1E2125] tabular-nums">
                    <span>{row.label}</span>
                    <span>{row.pct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-[#E3E8EE] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FF014F]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 bg-white rounded-lg p-3 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex flex-col justify-between">
            <p className="text-[10px] font-semibold text-[#64707D]">Cohort Rank</p>
            <div className="my-1">
              <p className="text-2xl font-extrabold text-[#1E2125] tabular-nums leading-none">
                #04
              </p>
              <p className="mt-1 text-[10px] text-[#64707D] tabular-nums">Top 3% · 140 students</p>
            </div>
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#15803D] pt-1.5 border-t border-[#ECEFF3]">
              <span>Auto-Graded</span>
              <span className="tabular-nums">86/100</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg px-3 py-2 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex items-center justify-between text-[10px] font-semibold text-[#64707D] tabular-nums">
          <span>React · Express.js · PostgreSQL</span>
          <span className="text-[#1E2125]">Q 18 / 25</span>
        </div>
      </div>
    );
  }

  if (variant === 'hostel-erp') {
    return (
      <div
        aria-label="HostelSync student hostel and mess management web application preview"
        className="w-full h-full bg-gradient-to-br from-[#F5F7F9] via-[#EDF1F5] to-[#E2E8EE] p-5 flex flex-col justify-between select-none"
      >
        <div className="flex items-center justify-between border-b border-[#D5DDE6] pb-2.5">
          <div>
            <p className="text-[10px] font-semibold text-[#FF014F]">HostelSync ERP</p>
            <p className="text-[13px] font-bold text-[#1E2125]">Block B · Room Allocation</p>
          </div>
          <span className="text-[10px] font-semibold text-[#64707D] tabular-nums">
            94% Occupied
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2.5">
          {[
            { room: 'B-201', status: '3 / 3 Beds', tone: 'text-[#1E2125]' },
            { room: 'B-202', status: '2 / 3 Beds', tone: 'text-[#15803D]' },
            { room: 'B-203', status: 'Maintenance', tone: 'text-[#FF014F]' },
            { room: 'B-204', status: '3 / 3 Beds', tone: 'text-[#1E2125]' },
            { room: 'B-205', status: '1 / 3 Beds', tone: 'text-[#15803D]' },
            { room: 'B-206', status: '3 / 3 Beds', tone: 'text-[#1E2125]' },
          ].map((item) => (
            <div
              key={item.room}
              className="bg-white rounded-lg p-2.5 shadow-[0_2px_8px_rgba(30,33,37,0.05)]"
            >
              <p className="text-[11px] font-extrabold text-[#1E2125] tabular-nums">
                {item.room}
              </p>
              <p className={`mt-1 text-[9.5px] font-semibold ${item.tone}`}>
                {item.status}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg px-3 py-2.5 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex items-center justify-between text-[10px]">
          <span className="font-semibold text-[#1E2125]">Monthly Mess Billing · Gate Pass</span>
          <span className="font-semibold text-[#64707D]">Angular · .NET</span>
        </div>
      </div>
    );
  }

  if (variant === 'career-portal') {
    return (
      <div
        aria-label="CareerBridge campus placement and student resume tracker interface preview"
        className="w-full h-full bg-gradient-to-br from-[#F7F9FB] via-[#EFF3F7] to-[#E4EBF2] p-5 flex flex-col justify-between select-none"
      >
        <div className="flex items-center justify-between border-b border-[#D5DDE6] pb-2.5">
          <div>
            <p className="text-[10px] font-semibold text-[#FF014F]">CareerBridge</p>
            <p className="text-[13px] font-bold text-[#1E2125]">Campus Placement Drives</p>
          </div>
          <span className="text-[10px] font-semibold text-[#1E2125] tabular-nums">
            18 Active Drives
          </span>
        </div>

        <div className="space-y-2 my-2.5">
          {[
            { company: 'CloudScale Labs', role: 'Frontend Intern · React', status: 'Shortlisted' },
            { company: 'FinEdge Systems', role: 'UI/UX Trainee · Figma', status: 'Round 2' },
            { company: 'NovaTech Studio', role: 'Junior Web Dev · Next.js', status: 'Eligible' },
          ].map((drive) => (
            <div
              key={drive.company}
              className="bg-white rounded-lg px-3 py-2 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex items-center justify-between gap-2"
            >
              <div>
                <p className="text-[11px] font-bold text-[#1E2125]">{drive.company}</p>
                <p className="text-[10px] text-[#64707D]">{drive.role}</p>
              </div>
              <span className="text-[10px] font-semibold text-[#FF014F] shrink-0">
                {drive.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-semibold text-[#64707D] pt-1">
          <span>Next.js · Figma · Strapi CMS</span>
          <span className="text-[#1E2125] tabular-nums">84% Placed</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="CalmCampus student mental wellness and counseling web interface preview"
      className="w-full h-full bg-gradient-to-br from-[#EEF4F0] via-[#F4F7F5] to-[#E6EEE8] p-5 flex flex-col justify-between select-none"
    >
      <div className="flex items-center justify-between border-b border-[#CFDCD4] pb-2.5">
        <div>
          <p className="text-[10px] font-semibold text-[#2E6B52]">CalmCampus</p>
          <p className="text-[13px] font-bold text-[#1E2125]">Student Wellness Desk</p>
        </div>
        <span className="text-[10px] font-semibold text-[#2E6B52]">100% Private</span>
      </div>

      <div className="grid grid-cols-12 gap-2.5 my-2.5">
        <div className="col-span-6 bg-white rounded-lg p-3 shadow-[0_2px_8px_rgba(30,33,37,0.05)]">
          <p className="text-[10px] font-semibold text-[#64707D]">Weekly Check-In</p>
          <div className="mt-2.5 flex items-end gap-1.5 h-14">
            {[45, 65, 55, 80, 72, 90, 84].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-[#4A8B70]/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-6 bg-white rounded-lg p-3 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex flex-col justify-between">
          <p className="text-[10px] font-semibold text-[#64707D]">Next Session</p>
          <div>
            <p className="text-[11px] font-bold text-[#1E2125]">Campus Counselor</p>
            <p className="text-[10px] text-[#64707D] tabular-nums">Thu · 3:30 PM</p>
          </div>
          <span className="inline-block text-center py-1 px-2 rounded bg-[#2E6B52] text-white text-[10px] font-semibold">
            Book Slot
          </span>
        </div>
      </div>

      <div className="bg-white rounded-lg px-3 py-2 shadow-[0_2px_8px_rgba(30,33,37,0.05)] flex items-center justify-between text-[10px] font-semibold text-[#64707D]">
        <span>Mood Journal · Self-Care Guides</span>
        <span className="text-[#1E2125]">Figma · React</span>
      </div>
    </div>
  );
}
