import InfoPage from '@/app/components/legal/InfoPage';
import { privacy } from '@/app/components/legal/content';

export default function PrivacyPolicyPage() {
  return <InfoPage title="Privacy Policy" {...privacy} effectiveDate />;
}
