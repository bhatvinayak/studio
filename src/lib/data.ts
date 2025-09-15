import type { User, Issue, Column } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', avatarUrl: 'https://picsum.photos/seed/1/32/32', skills: ['Frontend', 'React', 'UI/UX'] },
  { id: 'user-2', name: 'Bob', avatarUrl: 'https://picsum.photos/seed/2/32/32', skills: ['Backend', 'Node.js', 'Database'] },
  { id: 'user-3', name: 'Charlie', avatarUrl: 'https://picsum.photos/seed/3/32/32', skills: ['DevOps', 'CI/CD', 'AWS'] },
  { id: 'user-4', name: 'Diana', avatarUrl: 'https://picsum.photos/seed/4/32/32', skills: ['Frontend', 'Vue', 'Testing'] },
  { id: 'user-5', name: 'Eve', avatarUrl: 'https://picsum.photos/seed/5/32/32', skills: ['Backend', 'Python', 'AI/ML'] },
];

export const issues: Issue[] = [
  {
    id: 'FP-1',
    title: 'Implement user authentication',
    description: 'Set up user login, registration, and session management using JWT.',
    priority: 'urgent',
    status: 'in-progress',
    assignee: users[1],
    createdAt: '2023-10-01T10:00:00Z',
    updatedAt: '2023-10-02T14:30:00Z',
  },
  {
    id: 'FP-2',
    title: 'Design the main dashboard UI',
    description: 'Create mockups and a component library for the main dashboard view.',
    priority: 'high',
    status: 'todo',
    assignee: users[0],
    createdAt: '2023-10-01T11:00:00Z',
    updatedAt: '2023-10-01T11:00:00Z',
  },
  {
    id: 'FP-3',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment.',
    priority: 'high',
    status: 'done',
    assignee: users[2],
    createdAt: '2023-09-28T15:00:00Z',
    updatedAt: '2023-09-30T12:00:00Z',
  },
    {
    id: 'FP-4',
    title: 'Fix login button styling on mobile',
    description: 'The login button is misaligned on screens smaller than 375px.',
    priority: 'medium',
    status: 'in-progress',
    assignee: users[3],
    createdAt: '2023-10-03T09:00:00Z',
    updatedAt: '2023-10-03T11:20:00Z',
  },
  {
    id: 'FP-5',
    title: 'Develop REST API for issues',
    description: 'Create CRUD endpoints for managing project issues.',
    priority: 'high',
    status: 'todo',
    assignee: users[1],
    createdAt: '2023-10-02T16:00:00Z',
    updatedAt: '2023-10-02T16:00:00Z',
  },
  {
    id: 'FP-6',
    title: 'Integrate AI for task suggestions',
    description: 'Use the Genkit flow to suggest assignees for new tasks.',
    priority: 'medium',
    status: 'backlog',
    assignee: users[4],
    createdAt: '2023-10-04T10:00:00Z',
    updatedAt: '2023-10-04T10:00:00Z',
  },
  {
    id: 'FP-7',
    title: 'Refactor database schema for performance',
    description: 'Analyze query performance and add necessary indexes to the tables.',
    priority: 'low',
    status: 'backlog',
    createdAt: '2023-10-04T11:00:00Z',
    updatedAt: '2023-10-04T11:00:00Z',
  },
  {
    id: 'FP-8',
    title: 'Write unit tests for the API',
    description: 'Ensure all API endpoints have sufficient test coverage.',
    priority: 'medium',
    status: 'todo',
    createdAt: '2023-10-05T14:00:00Z',
    updatedAt: '2023-10-05T14:00:00Z',
  },
  {
    id: 'FP-9',
    title: 'Configure issue status workflow',
    description: 'Define the states and transitions for issues, e.g., Open -> In Progress -> In Review -> Done.',
    priority: 'high',
    status: 'done',
    assignee: users[1],
    createdAt: '2023-09-29T10:00:00Z',
    updatedAt: '2023-10-01T18:00:00Z',
  },
];

export const columns: Omit<Column, 'issues'>[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
  { id: 'canceled', title: 'Canceled' },
];

export const getColumnsWithIssues = (): Column[] => {
  const columnsWithIssues: Column[] = columns.map(col => ({ ...col, issues: [] }));

  issues.forEach(issue => {
    const column = columnsWithIssues.find(col => col.id === issue.status);
    if (column) {
      column.issues.push(issue);
    }
  });

  return columnsWithIssues;
};
