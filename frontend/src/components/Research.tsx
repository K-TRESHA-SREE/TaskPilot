"use client";

import { useRef, useState } from "react";
import { askPDFQuestion } from "../services/api";
import { Upload, FileText, Send, X, Loader2 } from "lucide-react";

export default function Research() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("PDF size must be less than 10 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setAnswer("");
    setError("");
  };

  const removeFile = () => {
    setFile(null);
    setAnswer("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAsk = async () => {
    if (!file) {
      setError("Please choose a PDF first.");
      return;
    }

    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnswer("");

      const result = await askPDFQuestion(file, question);

      setAnswer(result.answer);
    } catch (err) {
      console.error("Research error:", err);
      setError("Unable to analyze the PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          AI Research Assistant
        </h1>

        <p className="mt-2 text-gray-500">
          Upload your documents and ask questions using AI.
        </p>
      </div>

      {/* Upload Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-indigo-100 p-3">
            <Upload className="text-indigo-600" size={24} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Upload your PDF
            </h2>

            <p className="text-sm text-gray-500">
              PDF files up to 10 MB
            </p>
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Choose File Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-indigo-300 bg-indigo-50 px-5 py-8 font-medium text-indigo-600 transition hover:border-indigo-500 hover:bg-indigo-100"
        >
          <Upload size={20} />
          Choose PDF File
        </button>

        {/* Selected File */}
        {file && (
          <div className="mt-4 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-4">

            <div className="flex min-w-0 items-center gap-3">
              <FileText className="shrink-0 text-green-600" size={24} />

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {file.name}
                </p>

                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              className="rounded-lg p-2 text-gray-500 hover:bg-red-100 hover:text-red-600"
              aria-label="Remove selected PDF"
            >
              <X size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <h2 className="mb-4 font-semibold text-gray-800">
          Ask your document
        </h2>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Example: Summarize the main topics in this document..."
          className="w-full rounded-lg border border-gray-300 p-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          rows={4}
        />

        <button
          type="button"
          onClick={handleAsk}
          disabled={loading}
          className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Analyzing PDF...
            </>
          ) : (
            <>
              <Send size={18} />
              Ask AI
            </>
          )}
        </button>

        {/* Error */}
        {error && (
          <p className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* AI Answer */}
        {answer && (
          <div className="mt-6 rounded-lg border border-indigo-100 bg-indigo-50 p-5">

            <h3 className="mb-3 font-semibold text-indigo-700">
              AI Generated Answer
            </h3>

            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
              {answer}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}