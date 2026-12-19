"use client";

export function AuroraBackground({ variant = "light" }: { variant?: "light" | "gradient" }) {
  if (variant === "gradient") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div
          className="animate-aurora absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-teal-300/20 blur-3xl"
          style={{ animationDelay: "3s" }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-aurora absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
      <div
        className="animate-aurora absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-teal-100/60 blur-3xl"
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}
