'use client';

import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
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

type TaskCardProps = {
  issue: Issue;
};

const priorityIcons = {
  low: <ArrowDown className="h-4 w-4 text-muted-foreground" />,
  medium: <ArrowRight className="h-4 w-4 text-muted-foreground" />,
  high: <ArrowUp className="h-4 w-4 text-muted-foreground" />,
  urgent: <ArrowUp className="h-4 w-4 text-destructive" />,
};

export function TaskCard({ issue }: TaskCardProps) {
  return (
    <IssueDetailsSheet issue={issue} users={users}>
      <Card className="hover:bg-muted/80 transition-colors cursor-pointer">
        <CardHeader className="p-4 pb-0">
          <div className="flex items-start justify-between">
            <CardTitle className="text-base font-medium">{issue.title}</CardTitle>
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
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {issue.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">{issue.id}</Badge>
            <div className="flex items-center gap-1">
              {priorityIcons[issue.priority]}
              <span className="text-xs capitalize text-muted-foreground">{issue.priority}</span>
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
    </IssueDetailsSheet>
  );
}
