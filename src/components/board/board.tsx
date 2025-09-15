'use client';

import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';

import type { Column as ColumnType, Issue } from '@/lib/types';
import { Column } from './column';
import { TaskCard } from './task-card';
import { arrayMove } from '@dnd-kit/sortable';

type BoardProps = {
  columns: ColumnType[];
};

export function Board({ columns: initialColumns }: BoardProps) {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns);
  const [activeIssue, setActiveIssue] = useState<Issue | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const issue = columns
      .flatMap(col => col.issues)
      .find(i => i.id === active.id);
    if (issue) {
      setActiveIssue(issue);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveIssue(null);
    const { active, over } = event;

    if (!over) return;
    if (active.id === over.id) return;

    const activeColumnId = active.data.current?.sortable.containerId;
    const overColumnId = over.data.current?.sortable.containerId;

    if (!activeColumnId || !overColumnId) return;

    // Dragging columns (not implemented, but placeholder for future)
    if (columns.find(c => c.id === active.id)) {
      // Logic for reordering columns
      return;
    }

    // Dragging tasks
    if (activeColumnId === overColumnId) {
      // Move task within the same column
      setColumns(prevColumns => {
        const activeColumnIndex = prevColumns.findIndex(
          c => c.id === activeColumnId
        );
        if (activeColumnIndex === -1) return prevColumns;

        const activeColumn = prevColumns[activeColumnIndex];
        const oldIndex = activeColumn.issues.findIndex(i => i.id === active.id);
        const newIndex = activeColumn.issues.findIndex(i => i.id === over.id);

        if (oldIndex === -1 || newIndex === -1) return prevColumns;

        const newIssues = arrayMove(activeColumn.issues, oldIndex, newIndex);
        const newColumns = [...prevColumns];
        newColumns[activeColumnIndex] = { ...activeColumn, issues: newIssues };

        return newColumns;
      });
    } else {
      // Move task to a different column
      setColumns(prevColumns => {
        const activeColumnIndex = prevColumns.findIndex(
          c => c.id === activeColumnId
        );
        const overColumnIndex = prevColumns.findIndex(
          c => c.id === overColumnId
        );

        if (activeColumnIndex === -1 || overColumnIndex === -1) {
          return prevColumns;
        }

        let activeColumn = prevColumns[activeColumnIndex];
        let overColumn = prevColumns[overColumnIndex];

        const activeIssueIndex = activeColumn.issues.findIndex(
          i => i.id === active.id
        );
        if (activeIssueIndex === -1) return prevColumns;

        const [movedIssue] = activeColumn.issues.splice(activeIssueIndex, 1);
        movedIssue.status = overColumn.id;

        // Find the index to insert into the new column
        const overIssueIndex = overColumn.issues.findIndex(
          i => i.id === over.id
        );
        if (overIssueIndex !== -1) {
          overColumn.issues.splice(overIssueIndex, 0, movedIssue);
        } else {
          // If not over an issue, add to the end of the list
          overColumn.issues.push(movedIssue);
        }

        const newColumns = [...prevColumns];
        newColumns[activeColumnIndex] = { ...activeColumn };
        newColumns[overColumnIndex] = { ...overColumn };

        return newColumns;
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex-1">
        <SortableContext
          items={columns.map(c => c.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="flex gap-6 pb-4 overflow-x-auto">
            {columns.map(column => (
              <Column key={column.id} column={column} />
            ))}
          </div>
        </SortableContext>
      </div>
      <DragOverlay>
        {activeIssue ? <TaskCard issue={activeIssue} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
