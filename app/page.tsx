import { prisma } from '@/shared/lib/db';

export default async function Home() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  console.log(users);

  return <div>{process.env.NEXT_PUBLIC_SERVER_URL}</div>;
}
