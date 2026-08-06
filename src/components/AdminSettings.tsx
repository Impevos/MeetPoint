import { useState } from 'react'
import { ADMIN_BUTTON_GHOST, ADMIN_BUTTON_PRIMARY, ADMIN_INPUT, PageHeader, Panel } from './AdminUI'

type ToggleKey = 'autoApproveOrganizers' | 'requireStudentId' | 'holdPayouts' | 'maintenanceMode'

const TOGGLES: { key: ToggleKey; label: string; description: string }[] = [
  {
    key: 'autoApproveOrganizers',
    label: 'Auto-approve organizer applications',
    description: 'Skip manual review and publish new organizer profiles immediately.',
  },
  {
    key: 'requireStudentId',
    label: 'Require ID for student tickets',
    description: 'Organizers must check a student ID at the door before admitting a Student ticket.',
  },
  {
    key: 'holdPayouts',
    label: 'Hold payouts for reported events',
    description: 'Freeze an organizer payout automatically while an open report exists.',
  },
]

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: () => void
  label: string
  description: string
}) {
  return (
    <label className="flex items-start justify-between gap-stack-md cursor-pointer">
      <div>
        <p className="font-label-md text-label-md text-on-surface">{label}</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        className={`w-12 h-7 rounded-full p-1 shrink-0 transition-colors ${checked ? 'bg-primary' : 'bg-surface-variant'}`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </label>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-stack-xs">
      <span className="font-label-md text-label-md text-on-surface">{label}</span>
      {children}
      {hint && <span className="font-body-sm text-body-sm text-on-surface-variant">{hint}</span>}
    </label>
  )
}

function AdminSettings() {
  const [platformName, setPlatformName] = useState('MeetPoint')
  const [supportEmail, setSupportEmail] = useState('support@meetpoint.io')
  const [serviceFee, setServiceFee] = useState('5')
  const [payoutDelay, setPayoutDelay] = useState('7')
  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    autoApproveOrganizers: false,
    requireStudentId: true,
    holdPayouts: true,
    maintenanceMode: false,
  })
  const [saved, setSaved] = useState(false)

  function toggle(key: ToggleKey) {
    setToggles((current) => ({ ...current, [key]: !current[key] }))
    setSaved(false)
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Platform-wide configuration for moderation, fees, and support.">
        <button type="button" className={ADMIN_BUTTON_GHOST} onClick={() => setSaved(false)}>
          Discard
        </button>
        <button type="button" className={ADMIN_BUTTON_PRIMARY} onClick={() => setSaved(true)}>
          Save changes
        </button>
      </PageHeader>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-stack-md py-3 flex items-center gap-2 font-label-md text-label-md">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          Settings saved.
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter items-start">
        <Panel title="General" padded>
          <div className="flex flex-col gap-stack-md">
            <Field label="Platform name">
              <input
                className={ADMIN_INPUT}
                value={platformName}
                onChange={(event) => {
                  setPlatformName(event.target.value)
                  setSaved(false)
                }}
              />
            </Field>
            <Field label="Support email" hint="Shown to attendees who report a problem.">
              <input
                className={ADMIN_INPUT}
                type="email"
                value={supportEmail}
                onChange={(event) => {
                  setSupportEmail(event.target.value)
                  setSaved(false)
                }}
              />
            </Field>
          </div>
        </Panel>

        <Panel title="Fees and payouts" padded>
          <div className="flex flex-col gap-stack-md">
            <Field label="Service fee (%)" hint="Deducted from each paid ticket before payout.">
              <input
                className={ADMIN_INPUT}
                inputMode="numeric"
                value={serviceFee}
                onChange={(event) => {
                  setServiceFee(event.target.value.replace(/\D/g, '').slice(0, 2))
                  setSaved(false)
                }}
              />
            </Field>
            <Field label="Payout delay (days)" hint="Days after an event ends before funds are released.">
              <input
                className={ADMIN_INPUT}
                inputMode="numeric"
                value={payoutDelay}
                onChange={(event) => {
                  setPayoutDelay(event.target.value.replace(/\D/g, '').slice(0, 2))
                  setSaved(false)
                }}
              />
            </Field>
          </div>
        </Panel>

        <Panel title="Moderation" padded>
          <div className="flex flex-col gap-stack-lg">
            {TOGGLES.map((item) => (
              <Toggle
                key={item.key}
                checked={toggles[item.key]}
                onChange={() => toggle(item.key)}
                label={item.label}
                description={item.description}
              />
            ))}
          </div>
        </Panel>

        <section className="bg-white border border-error-container rounded-2xl shadow-sm overflow-hidden">
          <div className="p-stack-lg border-b border-error-container flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-error">Danger zone</h2>
          </div>
          <div className="p-stack-lg flex flex-col gap-stack-lg">
            <Toggle
              checked={toggles.maintenanceMode}
              onChange={() => toggle('maintenanceMode')}
              label="Maintenance mode"
              description="Take the public site offline. Admins keep access to this console."
            />
            <div className="flex items-start justify-between gap-stack-md">
              <div>
                <p className="font-label-md text-label-md text-on-surface">Purge cancelled events</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Permanently delete events cancelled more than 90 days ago. This cannot be undone.
                </p>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 border border-error rounded-lg font-label-sm text-label-sm text-error hover:bg-error-container/30 transition-colors shrink-0"
              >
                Purge
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default AdminSettings
