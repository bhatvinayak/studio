
'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, ListTodo, Loader2, CheckCircle2 } from 'lucide-react';
import { Board } from '@/components/board/board';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getColumnsWithIssues } from '@/lib/data';
import type { Column } from '@/lib/types';

export function Dashboard() {
  const [columns, setColumns] = useState<Column[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setColumns(getColumnsWithIssues());
    setIsClient(true);
  }, []);

  const todoCount = columns.find(c => c.id === 'todo')?.issues.length || 0;
  const inProgressCount = columns.find(c => c.id === 'in-progress')?.issues.length || 0;
  const doneCount = columns.find(c => c.id === 'done')?.issues.length || 0;

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">To Do</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todoCount}</div>
            <p className="text-xs text-muted-foreground">
              Tasks waiting to be started.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCount}</div>
            <p className="text-xs text-muted-foreground">
              Tasks currently being worked on.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doneCount}</div>
            <p className="text-xs text-muted-foreground">
              Tasks completed this sprint.
            </p>
          </CardContent>
        </Card>
      </div>
      
      {isClient && <Board columns={columns} />}
    </main>
  );
}
