"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileText, Type } from "lucide-react";

interface TextInputProps {
  onTextLoad: (text: string) => void;
  disabled?: boolean;
}

export function TextInput({ onTextLoad, disabled }: TextInputProps) {
  const [textValue, setTextValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const handleTextSubmit = () => {
    if (textValue.trim()) {
      onTextLoad(textValue.trim());
      setError(null);
    }
  };

  const handleTextFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setTextValue(text);
      onTextLoad(text);
    };
    reader.onerror = () => {
      setError("Failed to read text file");
    };
    reader.readAsText(file);
    
    // Reset input
    e.target.value = "";
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setError("PDF file must be less than 5MB");
      e.target.value = "";
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse-pdf", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to parse PDF");
      }

      const data = await response.json();
      setTextValue(data.text);
      onTextLoad(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse PDF");
    } finally {
      setIsLoading(false);
      e.target.value = "";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Type className="h-5 w-5" />
          Load Text
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <textarea
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          placeholder="Paste your text here..."
          disabled={disabled || isLoading}
          className="w-full h-32 p-3 text-sm border border-neutral-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:focus:ring-neutral-100"
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={handleTextSubmit}
            disabled={!textValue.trim() || disabled || isLoading}
          >
            <Type className="h-4 w-4" />
            Load Pasted Text
          </Button>

          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled || isLoading}
          >
            <FileText className="h-4 w-4" />
            Upload .txt
          </Button>

          <Button
            variant="outline"
            onClick={() => pdfInputRef.current?.click()}
            disabled={disabled || isLoading}
          >
            <Upload className="h-4 w-4" />
            {isLoading ? "Processing..." : "Upload PDF"}
          </Button>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt"
          onChange={handleTextFileUpload}
          className="hidden"
        />
        <input
          ref={pdfInputRef}
          type="file"
          accept=".pdf"
          onChange={handlePdfUpload}
          className="hidden"
        />
      </CardContent>
    </Card>
  );
}
