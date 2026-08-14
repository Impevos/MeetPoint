import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { ADMIN_BUTTON_GHOST, ADMIN_BUTTON_PRIMARY, ADMIN_INPUT, PageHeader, Panel } from './AdminUI'

type ToggleKey = 'autoApproveOrganizers' | 'requireStudentId' | 'holdPayouts' | 'maintenanceMode'

const TOGGLES: { key: ToggleKey; labelKey: string; descriptionKey: string }[] = [
  {
    key: 'autoApproveOrganizers',
    labelKey: 'admin.settings.autoApprove',
    descriptionKey: 'admin.settings.autoApproveDesc',
  },
  {
    key: 'requireStudentId',
    labelKey: 'admin.settings.requireStudentId',
    descriptionKey: 'admin.settings.requireStudentIdDesc',
  },
  {
    key: 'holdPayouts',
    labelKey: 'admin.settings.holdPayouts',
    descriptionKey: 'admin.settings.holdPayoutsDesc',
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
  const { t } = useTranslation()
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
      <PageHeader title={t('admin.settings.title')} subtitle={t('admin.settings.subtitle')}>
        <button type="button" className={ADMIN_BUTTON_GHOST} onClick={() => setSaved(false)}>
          {t('admin.settings.discard')}
        </button>
        <button type="button" className={ADMIN_BUTTON_PRIMARY} onClick={() => setSaved(true)}>
          {t('admin.settings.saveChanges')}
        </button>
      </PageHeader>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-stack-md py-3 flex items-center gap-2 font-label-md text-label-md">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          {t('admin.settings.saved')}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter items-start">
        <Panel title={t('admin.settings.general')} padded>
          <div className="flex flex-col gap-stack-md">
            <Field label={t('admin.settings.platformName')}>
              <input
                className={ADMIN_INPUT}
                value={platformName}
                onChange={(event) => {
                  setPlatformName(event.target.value)
                  setSaved(false)
                }}
              />
            </Field>
            <Field label={t('admin.settings.supportEmail')} hint="Shown to attendees who report a problem.">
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

        <Panel title={t('admin.settings.feesPayouts')} padded>
          <div className="flex flex-col gap-stack-md">
            <Field label={t('admin.settings.serviceFee')} hint="Deducted from each paid ticket before payout.">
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
            <Field label={t('admin.settings.payoutDelay')} hint="Days after an event ends before funds are released.">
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

        <Panel title={t('admin.settings.moderation')} padded>
          <div className="flex flex-col gap-stack-lg">
            {TOGGLES.map((item) => (
              <Toggle
                key={item.key}
                checked={toggles[item.key]}
                onChange={() => toggle(item.key)}
                label={t(item.labelKey)}
                description={t(item.descriptionKey)}
              />
            ))}
          </div>
        </Panel>

        <section className="bg-white border border-error-container rounded-2xl shadow-sm overflow-hidden">
          <div className="p-stack-lg border-b border-error-container flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md text-error">{t('admin.settings.dangerZone')}</h2>
          </div>
          <div className="p-stack-lg flex flex-col gap-stack-lg">
            <Toggle
              checked={toggles.maintenanceMode}
              onChange={() => toggle('maintenanceMode')}
              label={t('admin.settings.maintenanceMode')}
              description="Take the public site offline. Admins keep access to this console."
            />
            <div className="flex items-start justify-between gap-stack-md">
              <div>
                <p className="font-label-md text-label-md text-on-surface">{t('admin.settings.purgeTitle')}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t('admin.settings.purgeDesc')}
                </p>
              </div>
              <button
                type="button"
                className="px-3 py-1.5 border border-error rounded-lg font-label-sm text-label-sm text-error hover:bg-error-container/30 transition-colors shrink-0"
              >
                {t('admin.settings.purge')}
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default AdminSettings
