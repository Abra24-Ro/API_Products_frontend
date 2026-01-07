export const ProductSkeleton = ({
  variant = "table",
}: {
  variant?: "table" | "card";
}) => {
  if (variant === "card") {
    return (
      <div className="bg-[#1B2235] border border-white/5 rounded-xl p-4 space-y-4 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 bg-white/10 rounded" />
            <div className="h-3 w-1/3 bg-white/10 rounded" />
          </div>
        </div>

        <div className="h-5 w-24 bg-white/10 rounded-full" />

        <div className="flex gap-2 pt-2">
          <div className="h-9 flex-1 bg-white/10 rounded-lg" />
          <div className="h-9 flex-1 bg-white/10 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <tr className="border-b border-white/5 animate-pulse">
      <td className="p-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-white/10" />
          <div className="h-4 w-40 bg-white/10 rounded" />
        </div>
      </td>

      <td className="p-4">
        <div className="h-4 w-20 bg-white/10 rounded" />
      </td>

      <td className="p-4">
        <div className="h-5 w-24 bg-white/10 rounded-full" />
      </td>

      <td className="p-4">
        <div className="flex justify-end gap-2">
          <div className="w-8 h-8 bg-white/10 rounded-lg" />
          <div className="w-8 h-8 bg-white/10 rounded-lg" />
        </div>
      </td>
    </tr>
  );
};
