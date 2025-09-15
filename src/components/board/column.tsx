import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Column as ColumnType } from '@/lib/types';
import { TaskCard } from './task-card';

type ColumnProps = {
  column: ColumnType;
};

export function Column({ column }: ColumnProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: column.id, data: { type: 'Column', column } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="w-80 shrink-0"
    >
      <div {...listeners} className="flex items-center justify-between mb-4 cursor-grab active:cursor-grabbing">
        <h2 className="text-lg font-semibold font-headline">{column.title}</h2>
        <span className="text-sm font-medium text-muted-foreground bg-muted rounded-md px-2 py-1">
          {column.issues.length}
        </span>
      </div>
      <SortableContext
        items={column.issues.map(issue => issue.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-4">
          {column.issues.map(issue => (
            <TaskCard key={issue.id} issue={issue} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
