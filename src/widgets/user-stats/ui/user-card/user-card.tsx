import { LogoutButton } from '@/features/auth';
import { useUserStore } from '@/entities/user';
import { Avatar, AvatarFallback, AvatarImage, Skeleton } from '@/shared/ui/kit';

export const UserCard = () => {
  const { user } = useUserStore('user');

  if (!user) {
    return <Skeleton className="size-full" />;
  }

  const registrationDate = new Date(user.createdAt).toLocaleDateString('ru-RU');

  return (
    <div className="border-border/50 flex h-full flex-col justify-between gap-4 sm:border-r">
      <div className="flex flex-col items-center gap-6 pr-8 sm:flex-row sm:items-start">
        <div className="flex flex-col justify-between gap-4">
          <Avatar className="h-24 w-24 border shadow-sm">
            <AvatarImage alt={user.nickname || user.email} />
            <AvatarFallback className="text-3xl">
              {user.nickname?.substring(0, 1).toUpperCase() ||
                user.email.substring(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="flex h-full flex-col items-center justify-center text-center sm:items-start sm:text-left">
          <h2 className="text-2xl font-semibold tracking-tight">
            {user.nickname || 'Пользователь'}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">{user.email}</p>
          <p className="text-muted-foreground/80 mt-4 mb-6 text-xs">
            С нами с: {registrationDate}
          </p>
        </div>
      </div>
      <LogoutButton className="sm:w-fit" />
    </div>
  );
};
