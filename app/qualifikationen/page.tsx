import { ProfilePage, profileMetadata } from '@/components/profile-page'
import { QualificationsSection } from '@/components/qualifications-section'

export const metadata = profileMetadata(
  'qualifikationen',
  'Michelles Qualifikationen für die Hundebetreuung in Gevelsberg. Hier findest du ihre Erlaubnis, Sachkunde, Ausbildungen, Seminare und Workshops im Überblick.',
)

export default function Qualifikationen() {
  return (
    <ProfilePage page="qualifikationen">
      <QualificationsSection />
    </ProfilePage>
  )
}
