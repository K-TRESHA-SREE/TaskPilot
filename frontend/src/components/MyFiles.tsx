"use client";

import { useEffect, useRef, useState } from "react";
import { uploadPDF } from "../services/api";
import {
  Upload,
  FileText,
  Trash2,
  Loader2,
  CheckCircle,
} from "lucide-react";

interface FileRecord {
  id: string;
  name: string;
  pages: number;
  date: string;
}

const STORAGE_KEY = "taskpilot_recent_files";

export default function MyFiles() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<FileRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setFiles(JSON.parse(saved));
      }
    } catch (error) {
      console.error(error);
    }
  }, []);

  const saveFiles = (updatedFiles: FileRecord[]) => {
    setFiles(updatedFiles);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedFiles));
  };

  const handleUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setMessage("Please select a valid PDF.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("PDF must be smaller than 10 MB.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const result = await uploadPDF(file);

      const newFile: FileRecord = {
        id: `${Date.now()}-${file.name}`,
        name: result.filename,
        pages: result.pages,
        date: new Date().toLocaleString(),
      };

      saveFiles([newFile, ...files]);

      setMessage("PDF uploaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Unable to upload PDF. Please try again.");
    } finally {
      setLoading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const deleteFile = (id: string) => {
    saveFiles(files.filter((file) => file.id !== id));
  };

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Files
        </h1>

        <p className="mt-2 text-gray-500">
          Upload and manage your research documents.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-3">
          <Upload className="text-indigo-600" size={27} />

          <h2 className="text-lg font-semibold">
            Upload New Document
          </h2>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleUpload}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-indigo-300 bg-indigo-50 px-5 py-8 font-medium text-indigo-600 hover:bg-indigo-100 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload />
              Choose PDF to Upload
            </>
          )}
        </button>

        {message && (
          <p className="mt-4 text-sm text-indigo-600">
            {message}
          </p>
        )}

      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-lg font-semibold">
          Recent Uploads
        </h2>

        {files.length === 0 ? (
          <div className="py-10 text-center text-gray-400">
            <FileText size={40} className="mx-auto mb-3" />
            <p>No documents uploaded yet.</p>
          </div>
        ) : (
          <div className="space-y-3">

            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div className="flex min-w-0 items-center gap-3">

                  <FileText className="shrink-0 text-indigo-600" size={25} />

                  <div className="min-w-0">
                    <p className="truncate font-medium text-gray-800">
                      {file.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {file.pages} pages · {file.date}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />

                  <button
                    onClick={() => deleteFile(file.id)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove from history"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}