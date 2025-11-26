import { cn } from "@/lib/utils";
import React from "react";

interface AuroraTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    className?: string;
    children: React.ReactNode;
    as?: React.ElementType;
}

export function AuroraText({
    className,
    children,
    as: Component = "span",
    ...props
}: AuroraTextProps) {
    return (
        <Component
            className={cn(
                "relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-aurora bg-[length:200%_auto]",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
