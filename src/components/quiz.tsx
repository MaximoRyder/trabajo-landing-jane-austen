'use client';

import React, { useState, useEffect, useMemo, useCallback, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { questions, type Question } from '@/lib/questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveScore } from '@/app/actions';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Answers = (string | string[] | Record<string, string> | boolean | null)[];

function formatTime(milliseconds: number) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Enviando...' : 'Guardar Puntuación'}
    </Button>
  );
};

export function Quiz({ onFinish }: { onFinish: () => void }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Answers>(Array(questions.length).fill(null));
  const [quizFinished, setQuizFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const { toast } = useToast();


  const handleSaveScore = async (prevState: any, formData: FormData) => {
    const result = await saveScore(prevState, formData);
    if (result.success) {
      toast({
        title: "¡Puntuación Guardada!",
        description: "Tu resultado ha sido guardado con éxito.",
      })
      onFinish();
    }
    return result;
  };
  
  const [formState, formAction] = useActionState(handleSaveScore, { message: '', success: false });

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  
  const handleAnswerChange = useCallback((answer: string | string[] | Record<string, string> | boolean) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  }, [currentQuestionIndex, userAnswers]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setEndTime(Date.now());
      setQuizFinished(true);
    }
  };

  const score = useMemo(() => {
    if (!quizFinished) return 0;
    return userAnswers.reduce((total, answer, index) => {
      const question = questions[index];
      if (answer === null) return total;

      if (question.type === 'multiple-select') {
        const correct = question.correctAnswer as string[];
        const given = answer as string[];
        if (correct.length === given.length && correct.every(val => given.includes(val))) {
          return total + 1;
        }
      } else if (question.type === 'relation') {
        const correct = question.correctAnswer as Record<string, string>;
        const given = answer as Record<string, string>;
        if (Object.keys(correct).every(key => correct[key] === given[key])) {
          return total + 1;
        }
      } else if (typeof answer === 'string' && typeof question.correctAnswer === 'string') {
        if (answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase()) {
          return total + 1;
        }
      } else if (answer === question.correctAnswer) {
        return total + 1;
      }
      return total;
    }, 0);
  }, [quizFinished, userAnswers]);

  const timeTaken = useMemo(() => {
    if (startTime && endTime) {
      return endTime - startTime;
    }
    return 0;
  }, [startTime, endTime]);


  const renderQuestion = (question: Question) => {
    const answer = userAnswers[currentQuestionIndex];

    switch (question.type) {
      case 'multiple-choice':
        return (
          <RadioGroup value={answer as string} onValueChange={handleAnswerChange} className="space-y-3">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`q${question.id}-o${index}`} />
                <Label htmlFor={`q${question.id}-o${index}`} className="text-base">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'true-false':
        return (
          <RadioGroup value={answer === true ? 'Verdadero' : answer === false ? 'Falso' : ''} onValueChange={(val) => handleAnswerChange(val === 'Verdadero')} className="space-y-3">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`q${question.id}-o${index}`} />
                <Label htmlFor={`q${question.id}-o${index}`} className="text-base">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'fill-in-the-blank':
        return <Input type="text" value={answer as string || ''} onChange={e => handleAnswerChange(e.target.value)} className="text-base" />;
      
      case 'multiple-select':
        const selectedValues = (answer as string[]) || [];
        return (
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Checkbox
                  id={`q${question.id}-o${index}`}
                  checked={selectedValues.includes(option)}
                  onCheckedChange={(checked) => {
                    const newSelection = checked
                      ? [...selectedValues, option]
                      : selectedValues.filter(item => item !== option);
                    handleAnswerChange(newSelection);
                  }}
                />
                <Label htmlFor={`q${question.id}-o${index}`} className="text-base">{option}</Label>
              </div>
            ))}
             {question.helpText && <p className="text-sm text-muted-foreground">{question.helpText}</p>}
          </div>
        );
       case 'relation':
        const currentRelations = (answer as Record<string, string>) || {};
        return (
          <div className="space-y-4">
            {question.relationOptions?.items.map(item => (
              <div key={item.id} className="grid grid-cols-2 items-center gap-4">
                <Label className="text-base text-right">{item.text}</Label>
                <Select
                  value={currentRelations[item.id] || ''}
                  onValueChange={(value) => {
                    handleAnswerChange({ ...currentRelations, [item.id]: value });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona la autora..." />
                  </SelectTrigger>
                  <SelectContent>
                    {question.relationOptions?.matches.map(match => (
                      <SelectItem key={match} value={match}>{match}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
             {question.helpText && <p className="text-sm text-muted-foreground mt-2">{question.helpText}</p>}
          </div>
        );
      default:
        return null;
    }
  };

  if (quizFinished) {
    return (
      <Card className="border-0 shadow-none">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">¡Desafío completado!</CardTitle>
          <CardDescription className="text-lg">Este es tu resultado:</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-around text-center">
            <div>
              <p className="text-4xl font-bold text-primary">{score}</p>
              <p className="text-muted-foreground">Respuestas correctas</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">{formatTime(timeTaken)}</p>
              <p className="text-muted-foreground">Tiempo total</p>
            </div>
          </div>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="score" value={score} />
            <input type="hidden" name="time" value={timeTaken} />
            <div>
              <Label htmlFor="name" className="text-base">Ingresa tu nombre para guardar tu puntuación:</Label>
              <Input id="name" name="name" maxLength={30} required className="mt-2 text-base" />
            </div>
            {formState?.message && !formState.success && (
               <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{formState.message}</AlertDescription>
                </Alert>
            )}
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Pregunta {currentQuestionIndex + 1} de {questions.length}</CardTitle>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      <CardContent className="min-h-[200px] py-6">
        <p className="font-bold text-lg mb-6">{currentQuestion.question}</p>
        {renderQuestion(currentQuestion)}
      </CardContent>
      <CardFooter>
        <Button onClick={handleNextQuestion} className="w-full" disabled={userAnswers[currentQuestionIndex] === null}>
          {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Desafío'}
        </Button>
      </CardFooter>
    </Card>
  );
}
