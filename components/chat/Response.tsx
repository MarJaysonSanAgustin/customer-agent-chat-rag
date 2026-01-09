import { cn } from "@/lib/utils";
import { LucideBotMessageSquare, LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, ReactNode, RefAttributes } from "react";

interface ChatResponseProps {
  children: ReactNode;
  Icon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  className?: string;
}
export default function ChatResponse({
  children,
  Icon = LucideBotMessageSquare,
  className,
}: ChatResponseProps) {
  return (
    <div className="flex gap-3 mt-2 p-3">
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center p-2 border shadow-lg",
          className,
        )}
      >
        <Icon strokeWidth={1} size={20} />
      </div>
      {children}
    </div>
  );
}
