import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FinancialRecord,
  RegistrationCategory,
  RegistrationRecord,
} from '../types/models';

interface FinancialsAndRegistrationsProps {
  financials: FinancialRecord[];
  registrations: RegistrationRecord[];
}

export function FinancialsAndRegistrations({
  financials,
  registrations,
}: FinancialsAndRegistrationsProps) {
  const departmental = registrations.filter(
    (r) => r.category === RegistrationCategory.DEPARTMENTAL,
  );
  const statutory = registrations.filter(
    (r) => r.category === RegistrationCategory.STATUTORY,
  );

  const sortedFinancials = [...financials].sort((a, b) => a.sortOrder - b.sortOrder);
  const totalTurnover = sortedFinancials.reduce((sum, item) => sum + item.turnoverLakhs, 0);
  const peakRecord = sortedFinancials.reduce<FinancialRecord | null>(
    (best, item) => (!best || item.turnoverLakhs > best.turnoverLakhs ? item : best),
    null,
  );
  const avgTurnover =
    sortedFinancials.length > 0 ? Math.round(totalTurnover / sortedFinancials.length) : 0;

  return (
    <section id="financials" className="bg-[#F3F5F8] py-20 lg:py-28 border-b border-[#DCE3EC]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Registrations & Statutory Compliance */}
        <div id="registrations">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-2.5">
                Statutory Standing · Enlistments &amp; Compliance
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight">
                Registrations
              </h2>
            </div>
            <p className="text-sm text-[#5B6B80] max-w-md leading-relaxed">
              Active Class A government contractor enlistments and full statutory compliance across
              Uttar Pradesh public infrastructure departments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Departmental Enlistments */}
            <div className="bg-white border border-[#DCE3EC] p-7 sm:p-8">
              <h3 className="text-sm font-semibold text-[#8E6A1E] mb-5">
                Departmental Contractor Enlistments
              </h3>
              <dl className="divide-y divide-[#DCE3EC]">
                {departmental.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <dt className="text-base font-semibold text-[#14284A]">
                        {item.authority}
                      </dt>
                      {item.registrationNo && (
                        <p className="text-xs text-[#5B6B80] mt-0.5">{item.registrationNo}</p>
                      )}
                    </div>
                    <dd className="text-sm font-mono font-medium text-[#1F3A5F] shrink-0">
                      {item.statusLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Statutory Compliance */}
            <div className="bg-white border border-[#DCE3EC] p-7 sm:p-8">
              <h3 className="text-sm font-semibold text-[#8E6A1E] mb-5">
                Tax, Labour &amp; Statutory Compliance
              </h3>
              <dl className="divide-y divide-[#DCE3EC]">
                {statutory.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <dt className="text-base font-semibold text-[#14284A]">
                        {item.authority}
                      </dt>
                      {item.registrationNo && (
                        <p className="text-xs text-[#5B6B80] mt-0.5">{item.registrationNo}</p>
                      )}
                    </div>
                    <dd className="text-sm font-mono font-medium text-[#1F3A5F] shrink-0">
                      {item.statusLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Financial Strength Chart */}
        <div className="bg-white border border-[#DCE3EC] p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#DCE3EC] mb-8">
            <div>
              <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-2">
                Audited Financial Credentials
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight mb-2">
                Financial Strength
              </h2>
              <p className="text-sm sm:text-base text-[#5B6B80]">
                Annual civil-contract turnover in Rs. Lakh (
                {sortedFinancials[0]?.year || '2014-15'} to{' '}
                {sortedFinancials[sortedFinancials.length - 1]?.year || '2019-20'})
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-6 sm:gap-10">
              <div>
                <dt className="text-xs text-[#5B6B80] mb-1">Peak Year</dt>
                <dd className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#14284A]">
                  {peakRecord ? `Rs. ${peakRecord.turnoverLakhs}L` : '—'}
                </dd>
                <p className="text-xs text-[#8E6A1E] font-mono mt-0.5">
                  {peakRecord ? `FY ${peakRecord.year}` : ''}
                </p>
              </div>
              <div>
                <dt className="text-xs text-[#5B6B80] mb-1">Annual Average</dt>
                <dd className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#14284A]">
                  Rs. {avgTurnover}L
                </dd>
                <p className="text-xs text-[#5B6B80] mt-0.5">Per fiscal year</p>
              </div>
              <div>
                <dt className="text-xs text-[#5B6B80] mb-1">Cumulative</dt>
                <dd className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#14284A]">
                  Rs. {(totalTurnover / 100).toFixed(2)} Cr
                </dd>
                <p className="text-xs text-[#5B6B80] mt-0.5">
                  {sortedFinancials.length} audited years
                </p>
              </div>
            </dl>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sortedFinancials}
                margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6ECF4" />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#2B3A4F', fontSize: 13, fontFamily: 'IBM Plex Mono' }}
                  axisLine={{ stroke: '#C9D3E0' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#5B6B80', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}L`}
                />
                <Tooltip
                  cursor={{ fill: '#F3F5F8' }}
                  contentStyle={{
                    backgroundColor: '#14284A',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '13px',
                    fontFamily: 'IBM Plex Mono',
                    padding: '10px 14px',
                  }}
                  labelStyle={{ color: '#D6A94A', marginBottom: '4px' }}
                  formatter={(value) => [`Rs. ${Number(value)} Lakh`, 'Civil Turnover']}
                />
                <Bar dataKey="turnoverLakhs" maxBarSize={64} radius={[2, 2, 0, 0]}>
                  {sortedFinancials.map((entry) => (
                    <Cell
                      key={entry.id}
                      fill={
                        peakRecord && entry.id === peakRecord.id ? '#8E6A1E' : '#1F3A5F'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 pt-5 border-t border-[#DCE3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5B6B80]">
            <p className="font-semibold text-[#14284A]">
              Note: Certified by Chartered Accountants
            </p>
            <p className="font-mono tabular-nums">
              Values denominated in Indian Rupees (Rs. Lakh)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
