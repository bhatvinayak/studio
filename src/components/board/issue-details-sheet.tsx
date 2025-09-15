'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calendar,
  User,
} from 'lucide-react';

import type { Issue, User as UserType } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AiSuggestions } from './ai-suggestions';

type IssueDetailsSheetProps = {
  issue: Issue;
  users: UserType[];
  children: ReactNode;
};

const priorityIcons = {
  low: <ArrowDown className="h-4 w-4 text-muted-foreground" />,
  medium: <ArrowRight className="h-4 w-4 text-muted-foreground" />,
  high: <ArrowUp className="h-4 w-4 text-muted-foreground" />,
  urgent: <ArrowUp className="h-4 w-4 text-destructive" />,
};

const statusColors = {
  backlog: 'bg-gray-500',
  todo: 'bg-blue-500',
  'in-progress': 'bg-yellow-500',
  done: 'bg-green-500',
  canceled: 'bg-red-500',
};

export function IssueDetailsSheet({ issue, users, children }: IssueDetailsSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl pr-8">
            <Badge variant="outline" className="text-sm mb-2">{issue.id}</Badge>
            <br />
            {issue.title}
          </SheetTitle>
          <SheetDescription>
            Opened {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        <div className="grid gap-6">
          <div>
            <h3 className="text-lg font-semibold font-headline mb-2">Description</h3>
            <p className="text-muted-foreground">{issue.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Status</h4>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${statusColors[issue.status]}`} />
                <span className="capitalize">{issue.status.replace('-', ' ')}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Priority</h4>
              <div className="flex items-center gap-2">
                {priorityIcons[issue.priority]}
                <span className="capitalize">{issue.priority}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Assignee</h4>
              <div className="flex items-center gap-2 text-muted-foreground">
                {issue.assignee ? (
                  <>
                    <Image src={issue.assignee.avatarUrl} alt={issue.assignee.name} width={24} height={24} className="rounded-full" data-ai-hint="user avatar" />
                    <span>{issue.assignee.name}</span>
                  </>
                ) : (
                  <>
                    <User className="h-6 w-6 p-1 bg-muted rounded-full" />
                    <span>Unassigned</span>
                  </>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Last updated</h4>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{formatDistanceToNow(new Date(issue.updatedAt), { addSuffix: true })}</span>
              </div>
            </div>
          </div>

          <Separator />
          
          <AiSuggestions
            taskDescription={issue.description}
            teamMembers={users}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
