import { connectToDatabase } from "@/lib/mongodb/connection";
import { QuizResult } from "@/lib/mongodb/models";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectToDatabase();

    // Obtener top 10 scores ordenados por puntuación (desc) y tiempo (asc)
    const scores = await QuizResult.find()
      .sort({ score: -1, timeTaken: 1 })
      .limit(10)
      .lean();

    return NextResponse.json(scores);
  } catch (error) {
    console.error("Error fetching scores:", error);
    return NextResponse.json(
      { error: "Failed to fetch scores" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { playerName, score, timeTaken } = body;

    // Validación
    if (
      !playerName ||
      typeof score !== "number" ||
      typeof timeTaken !== "number"
    ) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    if (playerName.trim().length === 0 || playerName.length > 30) {
      return NextResponse.json(
        { error: "Player name must be between 1 and 30 characters" },
        { status: 400 }
      );
    }

    if (score < 0 || score > 10) {
      return NextResponse.json(
        { error: "Score must be between 0 and 10" },
        { status: 400 }
      );
    }

    if (timeTaken <= 0) {
      return NextResponse.json(
        { error: "Time taken must be positive" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const newScore = await QuizResult.create({
      playerName: playerName.trim(),
      score,
      timeTaken,
      submissionDate: new Date(),
    });

    return NextResponse.json(newScore, { status: 201 });
  } catch (error) {
    console.error("Error saving score:", error);
    return NextResponse.json(
      { error: "Failed to save score" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Score ID is required" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const deletedScore = await QuizResult.findByIdAndDelete(id);

    if (!deletedScore) {
      return NextResponse.json({ error: "Score not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Score deleted successfully" });
  } catch (error) {
    console.error("Error deleting score:", error);
    return NextResponse.json(
      { error: "Failed to delete score" },
      { status: 500 }
    );
  }
}
