import InfoPage from '@/app/components/legal/InfoPage';
import { guidelines } from '@/app/components/legal/content';

export default function ListingGuidelinesPage() {
  return <InfoPage title="Listing Guidelines" {...guidelines} />;
}
