'use client';

import Image from 'next/image';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  GripVertical,
  MoreHorizontal,
} from 'lucide-react';

import type { Issue } from '@/lib/types';
import { users } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { IssueDetailsSheet } from './issue-details-sheet';
import { cn } from '@/lib/utils';

type TaskCardProps = {
  issue: Issue;
  isOverlay?: boolean;
};

const priorityIcons = {
  low: <ArrowDown className="h-4 w-4 text-muted-foreground" />,
  medium: <ArrowRight className="h-4 w-4 text-muted-foreground" />,
  high: <ArrowUp className="h-4 w-4 text-muted-foreground" />,
  urgent: <ArrowUp className="h-4 w-4 text-destructive" />,
};

export function TaskCard({ issue, isOverlay }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: issue.id,
    data: {
      type: 'Issue',
      issue,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const card = (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        'hover:bg-muted/80 transition-colors',
        isDragging && 'opacity-50 ring-2 ring-primary',
        isOverlay && 'ring-2 ring-primary shadow-lg',
      )}
    >
      <CardHeader className="p-4 pb-0">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base font-medium">{issue.title}</CardTitle>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Change Status</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {issue.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {issue.id}
          </Badge>
          <div className="flex items-center gap-1">
            {priorityIcons[issue.priority]}
            <span className="text-xs capitalize text-muted-foreground">
              {issue.priority}
            </span>
          </div>
        </div>
        {issue.assignee && (
          <Image
            src={issue.assignee.avatarUrl}
            width={24}
            height={24}
            alt={issue.assignee.name}
            className="rounded-full"
            data-ai-hint="user avatar"
          />
        )}
      </CardFooter>
    </Card>
  );

  if (isOverlay) return card;

  return (
    <IssueDetailsSheet issue={issue} users={users}>
      {card}
    </IssueDetailsSheet>
  );
}
