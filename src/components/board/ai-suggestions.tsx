'use client';

import { useState, useTransition } from 'react';
import { Lightbulb, Users, Clock, Loader2 } from 'lucide-react';
import { predictTaskCompletion } from '@/ai/flows/ai-predict-task-completion';
import { suggestTaskAssignment } from '@/ai/flows/ai-suggest-task-assignment';
import type { User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

type AiSuggestionsProps = {
  taskDescription: string;
  teamMembers: User[];
};

type SuggestionResult = {
  suggestedTeamMembers: string[];
  reasoning: string;
};

type PredictionResult = {
  estimatedCompletionTime: string;
  confidenceLevel: string;
  rationale: string;
};

export function AiSuggestions({ taskDescription, teamMembers }: AiSuggestionsProps) {
  const [isAssigneeLoading, startAssigneeTransition] = useTransition();
  const [isPredictionLoading, startPredictionTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<SuggestionResult | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const { toast } = useToast();

  const handleSuggestAssignee = () => {
    startAssigneeTransition(async () => {
      setSuggestion(null);
      const teamMemberSkills = teamMembers.map(m => ({ name: m.name, skills: m.skills }));
      const result = await suggestTaskAssignment({ taskDescription, teamMemberSkills });
      if (result) {
        setSuggestion(result);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate assignee suggestions.',
        });
      }
    });
  };

  const handlePredictCompletion = () => {
    startPredictionTransition(async () => {
      setPrediction(null);
      const result = await predictTaskCompletion({
        taskDescription,
        historicalData: 'Similar tasks in the past took 3-5 days. One was delayed due to external dependencies.',
        teamAvailability: 'Alice is on vacation next week. Bob has 50% capacity.',
      });
      if (result) {
        setPrediction(result);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not predict completion time.',
        });
      }
    });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold font-headline mb-4 flex items-center gap-2">
        <Lightbulb className="text-primary" />
        AI-Powered Suggestions
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-5 w-5" />
              Suggest Assignee
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Get an AI-powered recommendation for the best team member to handle this task.
            </p>
            <Button onClick={handleSuggestAssignee} disabled={isAssigneeLoading}>
              {isAssigneeLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Suggest
            </Button>
            {suggestion && (
              <div className="mt-4 text-sm border-l-2 border-primary pl-3">
                <p className="font-semibold">
                  Recommended: {suggestion.suggestedTeamMembers.join(', ')}
                </p>
                <p className="text-muted-foreground italic">&quot;{suggestion.reasoning}&quot;</p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Predict Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Estimate the time required to complete this task based on historical data.
            </p>
            <Button onClick={handlePredictCompletion} disabled={isPredictionLoading}>
              {isPredictionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Predict
            </Button>
            {prediction && (
              <div className="mt-4 text-sm border-l-2 border-primary pl-3">
                <p className="font-semibold">
                  Estimate: {prediction.estimatedCompletionTime} ({prediction.confidenceLevel} Confidence)
                </p>
                <p className="text-muted-foreground italic">&quot;{prediction.rationale}&quot;</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
