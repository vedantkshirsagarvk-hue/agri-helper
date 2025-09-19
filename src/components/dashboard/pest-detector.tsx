"use client";

import { useState, useCallback, ChangeEvent } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, ScanEye, Upload, AlertCircle, Sparkles, Wand2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useDropzone } from "react-dropzone";
import { detectPestDiseaseAndRemedy } from "@/ai/flows/pest-disease-detection-and-remedy";

interface PestDetectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Result = {
  diagnosis: string;
  remedy: string;
};

export default function PestDetector({ open, onOpenChange }: PestDetectorProps) {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetState = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setIsLoading(false);
    setError(null);
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      resetState();
    }
    onOpenChange(isOpen);
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles[0]) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {'image/*': []},
    multiple: false
  });

  const handleDiagnose = async () => {
    if (!preview) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await detectPestDiseaseAndRemedy({ photoDataUri: preview });
      setResult(response);
    } catch (err) {
      setError(t("errorOccurred"));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <ScanEye className="text-primary" /> {t("pestDetector")}
          </DialogTitle>
          <DialogDescription>{t("uploadCropImage")}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {!result && (
            <div {...getRootProps()} className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}>
              <input {...getInputProps()} />
              {preview ? (
                <div className="relative h-48 w-full">
                  <Image src={preview} alt="Crop preview" fill style={{ objectFit: 'contain' }} />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Upload className="h-10 w-10" />
                  <p className="font-semibold">{t('dragAndDrop')}</p>
                </div>
              )}
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <Wand2 className="h-5 w-5 text-primary" />
                    {t("diagnosis")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  {result.diagnosis}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <Sparkles className="h-5 w-5 text-accent" />
                    {t("remedy")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  {result.remedy}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-2">
            {result ? (
                <Button variant="outline" onClick={resetState}>Diagnose Another</Button>
            ) : (
                <Button onClick={handleDiagnose} disabled={!preview || isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isLoading ? t("analyzing") : t("diagnose")}
                </Button>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
