import { Truck } from "lucide-react";

export const Logo = () => {
  return (
    <div className="flex items-center gap-2.5">
      {/* Ícono simple y limpio */}
      <div className="w-8 h-8 bg-[#00ED64] rounded-md flex items-center justify-center">
        <Truck className="w-[18px] h-[18px] text-[#0A0E1A]" strokeWidth={2.5} />
      </div>
      
      {/* Texto simple */}
      <span className="text-[#E4E7EB] font-semibold text-lg">
        Invio
      </span>
    </div>
  );
};