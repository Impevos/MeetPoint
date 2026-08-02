import { Suspense } from "react";
import { ProfileForm } from "@/components/profile/profile-form";
import { ProfileLoadError } from "@/components/profile/profile-load-error";
import { ProfilePageHeader } from "@/components/profile/profile-page-header";
import { ProfileSkeleton } from "@/components/profile/profile-skeleton";
import { getProfilePageData } from "@/lib/profile/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Profil | MeetPoint",
  description: "Kişisel ve organizasyon bilgilerini yönet",
};

async function ProfileContent() {
  try {
    const data = await getProfilePageData();
    return <ProfileForm initialData={data} />;
  } catch {
    return <ProfileLoadError />;
  }
}

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <ProfilePageHeader />

      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent />
      </Suspense>
    </div>
  );
}
