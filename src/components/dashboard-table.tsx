"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import type { QuizResult } from "@/lib/types";
import { AlertCircle, Trash2 } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { Skeleton } from "./ui/skeleton";

function formatTime(milliseconds: number) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

const TableSkeleton = () => (
  <div className="space-y-2">
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
  </div>
);

interface Score extends QuizResult {
  _id: string;
}

export interface DashboardTableRef {
  refresh: () => void;
}

interface DashboardTableProps {
  showDeleteButton?: boolean;
}

export const DashboardTable = forwardRef<
  DashboardTableRef,
  DashboardTableProps
>(({ showDeleteButton = false }, ref) => {
  const [scores, setScores] = useState<Score[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchScores = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/scores");
      if (!response.ok) {
        throw new Error("Error al cargar las puntuaciones");
      }
      const data = await response.json();
      setScores(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  }, []);

  async function handleDelete(id: string, playerName: string) {
    try {
      setDeletingId(id);
      const response = await fetch(`/api/scores?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Error al eliminar la puntuación");
      }

      toast({
        title: "Puntuación eliminada",
        description: `Se eliminó el registro de ${playerName}`,
      });

      // Recargar las puntuaciones
      await fetchScores();
    } catch (err) {
      toast({
        title: "Error",
        description:
          err instanceof Error
            ? err.message
            : "No se pudo eliminar la puntuación",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    fetchScores();
  }, [fetchScores]);

  // Exponer la función refresh al componente padre
  useImperativeHandle(ref, () => ({
    refresh: fetchScores,
  }));

  if (isLoading) {
    return <TableSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error al cargar el ranking</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!scores || scores.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        Aún no hay puntuaciones. ¡Sé el primero en completar el desafío!
      </p>
    );
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px] text-center">#</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead className="text-center">Puntuación</TableHead>
            <TableHead className="text-right">Tiempo</TableHead>
            {showDeleteButton && (
              <TableHead className="w-[100px] text-center">Acciones</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {scores.map((score, index) => (
            <TableRow key={score._id}>
              <TableCell className="font-medium text-center">
                {index + 1}
              </TableCell>
              <TableCell>{score.playerName}</TableCell>
              <TableCell className="text-center">{score.score} / 10</TableCell>
              <TableCell className="text-right">
                {formatTime(score.timeTaken)}
              </TableCell>
              {showDeleteButton && (
                <TableCell className="text-center">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={deletingId === score._id}
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          ¿Eliminar puntuación?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Se eliminará permanentemente el registro de{" "}
                          <strong>{score.playerName}</strong> con {score.score}
                          /10 puntos. Esta acción no se puede deshacer.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            handleDelete(score._id, score.playerName)
                          }
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Eliminar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
});

DashboardTable.displayName = "DashboardTable";
