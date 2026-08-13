import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { ADMIN_BUTTON_GHOST, ADMIN_BUTTON_PRIMARY, ADMIN_INPUT, PageHeader, Panel } from './AdminUI'

type ToggleKey = 'autoApproveOrganizers' | 'requireStudentId' | 'holdPayouts' | 'maintenanceMode'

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
  const { admin: t } = useLanguage()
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

  const toggleItems: { key: ToggleKey; label: string; description: string }[] = [
    {
      key: 'autoApproveOrganizers',
      label: t.settings.autoApproveOrganizers,
      description: t.settings.autoApproveOrganizersDesc,
    },
    {
      key: 'requireStudentId',
      label: t.settings.requireStudentId,
      description: t.settings.requireStudentIdDesc,
    },
    {
      key: 'holdPayouts',
      label: t.settings.holdPayouts,
      description: t.settings.holdPayoutsDesc,
    },
  ]

  function toggle(key: ToggleKey) {
    setToggles((current) => ({ ...current, [key]: !current[key] }))
    setSaved(false)
  }

  return (
    <>
      <PageHeader title={t.settings.title} subtitle={t.settings.subtitle}>
        <button type="button" className={ADMIN_BUTTON_GHOST} onClick={() => setSaved(false)}>
          {t.settings.discard}
        </button>
        <button type="button" className={ADMIN_BUTTON_PRIMARY} onClick={() => setSaved(true)}>
          {t.settings.saveChanges}
        </button>
      </PageHeader>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-stack-md py-3 flex items-center gap-2 font-label-md text-label-md">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          {t.settings.saved}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter items-start">
        <Panel title={t.settings.general} padded>
          <div className="flex flex-col gap-stack-md">
            <Field label={t.settings.platformName}>
              <input
                className={ADMIN_INPUT}
                value={platformName}
                onChange={(event) => {
                  setPlatformName(event.target.value)
                  setSaved(false)
                }}
              />
            </Field>
            <Field label={t.settings.supportEmail} hint={t.settings.supportEmailHint}>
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

        <Panel title={t.settings.feesAndPayouts} padded>
          <div className="flex flex-col gap-stack-md">
            <Field label={t.settings.serviceFee} hint={t.settings.serviceFeeHint}>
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
            <Field label={t.settings.payoutDelay} hint={t.settings.payoutDelayHint}>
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

        <Panel title={t.settings.moderation} padded>
          <div className="flex flex-col gap-stack-lg">
            {toggleItems.map((item) => (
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
            <h2 className="font-headline-md text-headline-md text-error">{t.settings.dangerZone}</h2>
          </div>
          <div className="p-stack-lg flex flex-col gap-stack-lg">
            <Toggle
              checked={toggles.maintenanceMode}
              onChange={() => toggle('maintenanceMode')}
              label={t.settings.maintenanceMode}
              description={t.settings.maintenanceModeDesc}
            />
            <div className="flex items-start justify-between gap-stack-md">
              <div>
                <p className="font-label-md text-label-md text-on-surface">{t.settings.purgeCancelled}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t.settings.purgeCancelledDesc}
                </p>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 border border-error rounded-lg font-label-sm text-label-sm text-error hover:bg-error-container/30 transition-colors shrink-0"
              >
                {t.settings.purge}
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default AdminSettings
