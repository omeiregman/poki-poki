import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message?: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-error/10 border border-error/20">
      <AlertCircle className="text-error flex-shrink-0" size={18} />
      <span className="text-error-text text-sm">{message}</span>
    </div>
  );
}
