import type { Column as ColumnType } from '@/lib/types';
import { TaskCard } from './task-card';

type ColumnProps = {
  column: ColumnType;
};

export function Column({ column }: ColumnProps) {
  return (
    <div className="w-80 shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold font-headline">{column.title}</h2>
        <span className="text-sm font-medium text-muted-foreground bg-muted rounded-md px-2 py-1">
          {column.issues.length}
        </span>
      </div>
      <div className="flex flex-col gap-4">
        {column.issues.map(issue => (
          <TaskCard key={issue.id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
