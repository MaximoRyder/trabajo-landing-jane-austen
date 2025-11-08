"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download, Home } from "lucide-react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";

export default function QRCodePage() {
  const appUrl = "https://austenverse-quiz.vercel.app";

  const downloadQR = async () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Tamaño del canvas (más grande para mejor calidad)
    const width = 800;
    const height = 1000;
    canvas.width = width;
    canvas.height = height;

    // Fondo degradado
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#1a1a2e");
    gradient.addColorStop(1, "#16213e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Texto superior
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 48px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Escaneá y jugá", width / 2, 100);

    // Capturar el QR code
    const qrElement = document.getElementById("qr-code");
    if (!qrElement) return;

    // Cargar el SVG del pavo real
    const peacockResponse = await fetch("/img/peacock-stencil.svg");
    const peacockSvgText = await peacockResponse.text();

    // Clonar el QR y reemplazar la referencia del SVG con el contenido real
    const qrClone = qrElement.cloneNode(true) as SVGElement;
    const imageElement = qrClone.querySelector("image");
    if (imageElement) {
      // Crear un data URL del SVG del pavo real
      const peacockDataUrl =
        "data:image/svg+xml;base64," + btoa(peacockSvgText);
      imageElement.setAttribute("href", peacockDataUrl);
    }

    const svgData = new XMLSerializer().serializeToString(qrClone);
    const img = new Image();

    img.onload = () => {
      // Dibujar QR en el centro con fondo blanco
      const qrSize = 500;
      const qrX = (width - qrSize) / 2;
      const qrY = 180;

      // Fondo blanco con bordes redondeados para el QR
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(qrX - 20, qrY - 20, qrSize + 40, qrSize + 40, 20);
      ctx.fill();

      ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

      // Texto inferior
      ctx.fillStyle = "#ffffff";
      ctx.font = "28px sans-serif";
      ctx.fillText("Jane Austen", width / 2, qrY + qrSize + 100);

      ctx.font = "20px sans-serif";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("Orgullo y Prejuicio", width / 2, qrY + qrSize + 140);

      // Descargar
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "austenverse-quiz-qr.png";
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <h1 className="font-headline text-2xl font-bold">Código QR</h1>
          </div>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <Home className="h-4 w-4" />
              Inicio
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
              Escanea para acceder
            </CardTitle>
            <CardDescription>
              Escanea este código QR con tu teléfono para abrir AustenVerse Quiz
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <QRCodeSVG
                id="qr-code"
                value={appUrl}
                size={256}
                level="H"
                includeMargin={true}
                fgColor="#000000"
                imageSettings={{
                  src: "/img/peacock-stencil.svg",
                  height: 80,
                  width: 80,
                  excavate: true,
                }}
              />
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground break-all">
                {appUrl}
              </p>

              <Button onClick={downloadQR} className="w-full gap-2">
                <Download className="h-4 w-4" />
                Descargar QR Code
              </Button>
            </div>

            <div className="text-xs text-muted-foreground text-center">
              <p>💡 Puedes imprimir este código y colocarlo en tu evento,</p>
              <p>presentación o compartirlo en redes sociales</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
