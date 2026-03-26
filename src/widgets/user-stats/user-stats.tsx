'use client';

import { UserCard } from './ui/user-card/user-card';
import { UserKpi } from './ui/user-kpi/user-kpi';

export const UserStats = () => {
  return (
    <div className="bg-card text-card-foreground mb-8 overflow-hidden rounded-xl border shadow-sm">
      <div className="flex flex-col gap-8 p-6 md:flex-row md:gap-12 md:p-8">
        <div className="md:w-1/3">
          <UserCard />
        </div>
        <UserKpi />
      </div>
    </div>
  );
};
