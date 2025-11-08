"use server";

import { connectToDatabase } from "@/lib/mongodb/connection";
import { QuizResult } from "@/lib/mongodb/models";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const scoreSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es requerido.")
    .max(30, "El nombre no puede tener más de 30 caracteres."),
  score: z.number().int().min(0).max(10),
  time: z.number().int().positive(),
});

export async function saveScore(prevState: any, formData: FormData) {
  const validatedFields = scoreSchema.safeParse({
    name: formData.get("name"),
    score: Number(formData.get("score")),
    time: Number(formData.get("time")),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.name?.[0] ||
        "Error de validación.",
      success: false,
    };
  }

  const { name, score, time } = validatedFields.data;

  try {
    await connectToDatabase();

    await QuizResult.create({
      playerName: name,
      score: score,
      timeTaken: time,
      submissionDate: new Date(),
    });

    revalidatePath("/");
    revalidatePath("/admin/dashboard");
    return { message: "Puntuación guardada.", success: true };
  } catch (error) {
    console.error("Error saving score:", error);
    const errorMessage =
      error instanceof Error
        ? error.message
        : "No se pudo guardar la puntuación.";
    return { message: errorMessage, success: false };
  }
}
