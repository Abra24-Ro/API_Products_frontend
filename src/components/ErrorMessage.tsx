import type { PropsWithChildren } from "react";
import { AlertCircle } from "lucide-react";

export const ErrorMessage = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex items-start gap-2 p-3 bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-lg mt-2 mb-4">
      <AlertCircle className="w-4 h-4 text-[#EF4444] flex-shrink-0 mt-0.5" />
      <p className="text-sm text-[#EF4444] leading-relaxed">{children}</p>
    </div>
  );
};