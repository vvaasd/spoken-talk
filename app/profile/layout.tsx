import { ProtectedProvider } from '@/app/providers';
import { DefaultProps } from '@/shared/types';

export default function ProfileLayout({ children }: DefaultProps) {
  return <ProtectedProvider>{children}</ProtectedProvider>;
}
