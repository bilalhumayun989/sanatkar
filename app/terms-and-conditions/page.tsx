import InfoPage from '@/app/components/legal/InfoPage';
import { terms } from '@/app/components/legal/content';

export default function TermsPage() {
  return <InfoPage title="Terms & Conditions" {...terms} effectiveDate />;
}
