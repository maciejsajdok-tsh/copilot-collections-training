import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 12);

  const user1 = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice',
      password: hashedPassword,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      name: 'Bob',
      password: hashedPassword,
    },
  });

  const project1 = await prisma.project.upsert({
    where: { id: 'proj1' },
    update: {},
    create: {
      id: 'proj1',
      name: 'Project Alpha',
      ownerId: user1.id,
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: 'proj2' },
    update: {},
    create: {
      id: 'proj2',
      name: 'Project Beta',
      ownerId: user2.id,
    },
  });

  const task1 = await prisma.task.upsert({
    where: { id: 'task1' },
    update: {},
    create: {
      id: 'task1',
      title: 'Setup Database',
      status: 'DONE',
      priority: 'HIGH',
      projectId: project1.id,
      assigneeId: user1.id,
    },
  });

  const task2 = await prisma.task.upsert({
    where: { id: 'task2' },
    update: {},
    create: {
      id: 'task2',
      title: 'Create API',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      projectId: project1.id,
      assigneeId: user2.id,
    },
  });

  const task3 = await prisma.task.upsert({
    where: { id: 'task3' },
    update: {},
    create: {
      id: 'task3',
      title: 'Write Tests',
      status: 'TODO',
      priority: 'LOW',
      projectId: project2.id,
    },
  });

  const task4 = await prisma.task.upsert({
    where: { id: 'task4' },
    update: {},
    create: {
      id: 'task4',
      title: 'Deploy to Prod',
      status: 'TODO',
      priority: 'HIGH',
      projectId: project2.id,
      assigneeId: user2.id,
    },
  });

  await prisma.comment.upsert({
    where: { id: 'comment1' },
    update: {},
    create: {
      id: 'comment1',
      content: 'Database connection looks good.',
      taskId: task1.id,
      authorId: user2.id,
    },
  });

  await prisma.comment.upsert({
    where: { id: 'comment2' },
    update: {},
    create: {
      id: 'comment2',
      content: 'I will start on this soon.',
      taskId: task2.id,
      authorId: user1.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
