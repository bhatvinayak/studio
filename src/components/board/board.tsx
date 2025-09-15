import type { Column as ColumnType } from '@/lib/types';
import { Column } from './column';

type BoardProps = {
  columns: ColumnType[];
};

export function Board({ columns }: BoardProps) {
  return (
    <div className="flex-1">
        <div className="flex gap-6 pb-4 overflow-x-auto">
          {columns.map(column => (
            <Column key={column.id} column={column} />
          ))}
        </div>
    </div>
  );
}
