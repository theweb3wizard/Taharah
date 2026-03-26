"use client";

import { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, BookOpenCheck, Loader2 } from "lucide-react";
import { ZAKAT_TOPICS } from "@/lib/constants";
import { useZakat } from "@/context/ZakatContext";
import { explainZakatRationale } from "@/ai/flows/explain-zakat-rationale";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

export default function RationaleExplainer() {
  const { settings } = useZakat();
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    if (!topic) {
      setError("Please select a topic first.");
      return;
    }
    setError(null);
    setExplanation("");
    startTransition(async () => {
      const result = await explainZakatRationale({
        fiqhSchool: settings.fiqhSchool,
        zakatTopic: topic,
        userQuestion: question,
      });

      if (result && result.explanation) {
        setExplanation(result.explanation);
      } else {
        setError("Could not generate an explanation. Please try again.");
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BookOpenCheck className="h-6 w-6 text-primary" />
          Zakat Rationale Explainer
        </CardTitle>
        <CardDescription>
          Get AI-powered explanations for Zakat rulings based on your Fiqh school.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select onValueChange={setTopic} value={topic}>
          <SelectTrigger>
            <SelectValue placeholder="Select a Zakat topic..." />
          </SelectTrigger>
          <SelectContent>
            {ZAKAT_TOPICS.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Textarea
          placeholder="Ask a specific question (optional)..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        {error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-4">
        <Button onClick={handleSubmit} disabled={isPending || !topic}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Explain Rationale
        </Button>
        {isPending && (
          <div className="space-y-2 text-sm text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin inline-block" />
            Generating explanation...
          </div>
        )}
        {explanation && (
          <Alert>
            <AlertTitle className="font-headline">Explanation</AlertTitle>
            <AlertDescription className="prose prose-sm dark:prose-invert max-w-none text-foreground whitespace-pre-wrap font-body">
              {explanation}
            </AlertDescription>
          </Alert>
        )}
      </CardFooter>
    </Card>
  );
}
