import { Database } from 'lucide-react';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '../kit';
import type { EmptyDataProps } from './empty-data.types';

export const EmptyData = ({ ...props }: EmptyDataProps) => {
  return (
    <Empty {...props}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Database />
        </EmptyMedia>
        <EmptyTitle>Нет данных</EmptyTitle>
        <EmptyDescription>История разборов пуста</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
};
