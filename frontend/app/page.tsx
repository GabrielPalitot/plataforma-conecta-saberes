import { paths } from '@/common/paths';
import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect(paths.dashboard);
}
