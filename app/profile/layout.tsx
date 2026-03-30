import { ProtectedProvider } from '@/app/providers';
import type { DefaultProps } from '@/shared/types';

export default function ProfileLayout({ children }: DefaultProps) {
  return <ProtectedProvider>{children}</ProtectedProvider>;
}
