"use client";

import { saveScore } from "@/app/actions";
import { Quiz } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Award, BookOpen, Feather, QrCode, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useActionState, useRef, useState } from "react";
import { DashboardTable, type DashboardTableRef } from "./dashboard-table";
import { LogoIcon } from "./icons";
import { Separator } from "./ui/separator";

export function LandingPage() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const dashboardRef = useRef<DashboardTableRef>(null);

  const handleSaveScore = async (prevState: any, formData: FormData) => {
    const result = await saveScore(prevState, formData);
    if (result.success) {
      onFinish();
    }
    return result;
  };

  const onFinish = () => {
    setIsQuizOpen(false);
    // Actualizar el ranking cuando se guarde una puntuación
    setTimeout(() => {
      dashboardRef.current?.refresh();
    }, 500);
  };

  const [formState, formAction] = useActionState(handleSaveScore, {
    message: "",
    success: false,
  });

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <LogoIcon className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold">AustenVerse</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/qr">
              <Button variant="ghost" size="icon" title="Código QR">
                <QrCode className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              onClick={() =>
                document
                  .getElementById("desafio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Desafío
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[400px] w-full">
          <Image
            src="/img/hero-background.webp"
            alt="Una hermosa casa de campo inglesa, que representa el escenario de Orgullo y Prejuicio."
            fill
            className="object-cover"
            priority
            data-ai-hint="english manor"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
            <h2 className="font-headline text-4xl md:text-6xl font-bold">
              Orgullo y Prejuicio
            </h2>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
              Una de las novelas más queridas y admiradas de la literatura
              universal. Una historia de amor, orgullo, ironía y transformación,
              escrita con la mirada aguda de una autora adelantada a su tiempo.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 space-y-12 md:space-y-20">
          <section
            id="autora"
            className="grid md:grid-cols-5 gap-8 md:gap-12 items-center"
          >
            <div className="md:col-span-2 relative aspect-[4/5]">
              <Image
                src="/img/jane-austen-portrait.webp"
                alt="Un retrato que representa a Jane Austen."
                fill
                className="rounded-lg shadow-2xl object-cover"
                data-ai-hint="woman portrait"
              />
            </div>
            <div className="md:col-span-3">
              <h3 className="font-headline text-3xl md:text-4xl font-bold flex items-center gap-3">
                <Feather className="h-8 w-8 text-primary" />
                La autora — Jane Austen
              </h3>
              <p className="mt-4 text-foreground/80">
                Jane Austen nació el 16 de diciembre de 1775 en Steventon,
                Inglaterra, y falleció el 18 de julio de 1817 en Winchester. Fue
                una de las escritoras más influyentes de la literatura inglesa y
                una pionera de la novela moderna.
              </p>
              <p className="mt-4 text-foreground/80">
                Desde joven mostró un talento excepcional para observar —con
                ingenio e ironía— la vida cotidiana y las costumbres de su
                época. Entre sus obras más reconocidas se encuentran "Orgullo y
                prejuicio", "Sentido y sensibilidad", "Emma" y "Persuasión",en
                las que combinó el romance, la crítica social y el humor.
              </p>
              <p className="mt-4 text-foreground/80">
                Sus obras reflejan la situación de las mujeres y las diferencias
                sociales en la Inglaterra del siglo XIX.
              </p>
              <p className="mt-4 text-foreground/80">
                Aunque murió joven, Jane Austen dejó un legado literario enorme
                y hoy es considerada una pionera de la novela moderna y una
                autora admirada en todo el mundo.{" "}
              </p>
              <blockquote className="mt-6 border-l-4 border-primary pl-4 italic text-foreground/90 font-headline text-xl">
                “No hay encanto igual al de una mente cultivada.”
              </blockquote>
            </div>
          </section>

          <section
            id="obra"
            className="grid md:grid-cols-5 gap-8 md:gap-12 items-center"
          >
            <div className="md:col-span-2 relative aspect-[4/5] md:order-last">
              <Image
                src="/img/pride-prejudice-cover.webp"
                alt="Una representación artística de una pareja de la época de la Regencia, para Orgullo y Prejuicio."
                fill
                className="rounded-lg shadow-2xl object-cover"
                data-ai-hint="regency couple"
              />
            </div>
            <div className="md:col-span-3">
              <h3 className="font-headline text-3xl md:text-4xl font-bold flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                La obra — Orgullo y Prejuicio (1813)
              </h3>
              <p className="mt-4 text-foreground/80">
                Orgullo y prejuicio es una novela escrita por Jane Austen y
                publicada en 1813. La historia transcurre en la Inglaterra del
                siglo XIX y se centra en la familia Bennet, formada por el señor
                y la señora Bennet y sus cinco hijas. La madre está muy
                preocupada por conseguir buenos matrimonios para ellas, ya que
                la familia no tiene una gran fortuna.
              </p>
              <p className="mt-4 text-foreground/80">
                Cuando llega al vecindario el señor Bingley, un joven rico y
                amable, la vida de las Bennet cambia por completo. Bingley
                pronto se interesa por Jane, la hija mayor, mientras que su
                amigo, el señor Darcy, llama la atención de Elizabeth, aunque su
                orgullo y su manera distante hacen que ella lo juzgue mal desde
                el principio.
              </p>
              <p className="mt-4 text-foreground/80">
                A lo largo de la historia, surgen malentendidos, rumores y
                conflictos que separan a los personajes. Elizabeth cree que
                Darcy es un hombre arrogante y egoísta, pero con el tiempo
                descubre que es mucho más noble de lo que imaginaba. Él, por su
                parte, aprende a dejar de lado su orgullo y a valorar la
                inteligencia y el carácter de Elizabeth.
              </p>
              <p className="mt-4 text-foreground/80">
                Al final, ambos reconocen sus errores, superan sus prejuicios y
                terminan enamorándose sinceramente. También se casan Jane y
                Bingley, cerrando la historia con un final feliz.
              </p>
              <p className="mt-4 text-foreground/80">
                En esta novela, Jane Austen critica las diferencias sociales y
                la idea de que el matrimonio debe basarse en el dinero o la
                posición.
              </p>
              <p className="mt-4 text-foreground/80">
                Con una mezcla de humor, ironía y realismo, muestra que el
                verdadero amor se construye con respeto, comprensión y
                honestidad.
              </p>
            </div>
          </section>

          <Separator />

          <section id="desafio" className="text-center scroll-mt-20">
            <Card className="max-w-3xl mx-auto bg-card/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                  <Award className="h-8 w-8 text-primary" />
                  Desafío Austen
                </CardTitle>
                <CardDescription className="text-lg pt-2">
                  Supera 10 retos sobre Jane Austen y Orgullo y Prejuicio para
                  convertirte en un/a “Experto/a Bennet”.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" onClick={() => setIsQuizOpen(true)}>
                  Comenzar el desafío
                </Button>
              </CardContent>
            </Card>
          </section>

          <Separator />

          <section id="dashboard" className="scroll-mt-20">
            <h3 className="font-headline text-3xl md:text-4xl font-bold text-center flex items-center justify-center gap-3 mb-8">
              <Trophy className="h-8 w-8 text-primary" />
              Ránking de Expertos Bennet
            </h3>
            <Suspense
              fallback={<div className="text-center">Cargando ranking...</div>}
            >
              <DashboardTable ref={dashboardRef} />
            </Suspense>
          </section>

          <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
            <DialogContent className="max-w-2xl w-full p-0">
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="font-headline text-2xl">
                  Desafío Austen
                </DialogTitle>
                <DialogDescription>
                  Un cuestionario de 10 preguntas sobre Jane Austen y su obra
                  Orgullo y Prejuicio.
                </DialogDescription>
              </DialogHeader>
              <Suspense fallback={<div>Cargando...</div>}>
                <Quiz onFinish={onFinish} />
              </Suspense>
            </DialogContent>
          </Dialog>
        </div>
      </main>

      <footer className="bg-background/80 border-t">
        <div className="container mx-auto py-6 px-4 md:px-6 text-center text-foreground/60">
          <h4 className="font-headline text-lg font-semibold mb-2">
            Integrantes del proyecto
          </h4>
          <p>
            Agustina Kay • Franca Paglia • Diego Filas • Camilo Charre • Lautaro
            Bernardini
          </p>
          <p className="text-sm mt-4">
            &copy; {new Date().getFullYear()} AustenVerse. Todos los derechos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
