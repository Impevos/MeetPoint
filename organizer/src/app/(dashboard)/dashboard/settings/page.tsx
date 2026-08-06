import { SettingsForm } from "@/components/settings/settings-form";

export const metadata = {
  title: "Ayarlar | MeetPoint",
  description: "Dil, görünüm, bildirim ve güvenlik tercihlerini yönet",
};

export default function SettingsPage() {
  return <SettingsForm />;
}
