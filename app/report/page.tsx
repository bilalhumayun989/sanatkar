import InfoPage from '@/app/components/legal/InfoPage';
import { reports } from '@/app/components/legal/content';

export default function ReportPage() {
  return <InfoPage title="Report an Ad / Report a User" {...reports} />;
}
