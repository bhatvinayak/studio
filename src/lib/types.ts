export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  skills: string[];
};

export type Issue = {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'backlog' | 'todo' | 'in-progress' | 'done' | 'canceled';
  assignee?: User;
  createdAt: string;
  updatedAt: string;
};

export type Column = {
  id: 'backlog' | 'todo' | 'in-progress' | 'done' | 'canceled';
  title: string;
  issues: Issue[];
};
