import Image from "next/image";

const cardStyles = {
  "Personal Loan": {
    surface:
      "bg-linear-to-br from-blue-50/90 to-white border-blue-200/80 hover:border-blue-400/80 [html.dark_&]:from-blue-950/50 [html.dark_&]:to-slate-900 [html.dark_&]:border-blue-800/50",
    iconWrap: "bg-blue-600/10 ring-1 ring-blue-500/20 [html.dark_&]:bg-blue-500/20",
    accent: "from-blue-500 to-indigo-500",
  },
  "Home Loan": {
    surface:
      "bg-linear-to-br from-emerald-50/90 to-white border-emerald-200/80 hover:border-emerald-400/80 [html.dark_&]:from-emerald-950/50 [html.dark_&]:to-slate-900 [html.dark_&]:border-emerald-800/50",
    iconWrap: "bg-emerald-600/10 ring-1 ring-emerald-500/20 [html.dark_&]:bg-emerald-500/20",
    accent: "from-emerald-500 to-teal-500",
  },
  "Business Loan": {
    surface:
      "bg-linear-to-br from-violet-50/90 to-white border-violet-200/80 hover:border-violet-400/80 [html.dark_&]:from-violet-950/50 [html.dark_&]:to-slate-900 [html.dark_&]:border-violet-800/50",
    iconWrap: "bg-violet-600/10 ring-1 ring-violet-500/20 [html.dark_&]:bg-violet-500/20",
    accent: "from-violet-500 to-purple-500",
  },
  "Secure Loan": {
    surface:
      "bg-linear-to-br from-amber-50/90 to-white border-amber-200/80 hover:border-amber-400/80 [html.dark_&]:from-amber-950/50 [html.dark_&]:to-slate-900 [html.dark_&]:border-amber-800/50",
    iconWrap: "bg-amber-600/10 ring-1 ring-amber-500/20 [html.dark_&]:bg-amber-500/20",
    accent: "from-amber-500 to-orange-500",
  },
};

export default function LoanCard({ title, description, icon, bgClass }) {
  const style = cardStyles[title] || {
    surface:
      "bg-white border-slate-200 hover:border-slate-300 [html.dark_&]:bg-slate-900 [html.dark_&]:border-slate-800",
    iconWrap: "bg-slate-100 ring-1 ring-slate-200 [html.dark_&]:bg-slate-800",
    accent: "from-blue-500 to-cyan-500",
  };
  const surfaceClass = bgClass || style.surface;

  return (
    <div
      className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl min-[820px]:p-8 ${surfaceClass}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r opacity-80 transition-opacity group-hover:opacity-100 ${style.accent}`}
      />

      {/* Icon */}
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl p-3 transition-transform duration-300 group-hover:scale-105 ${style.iconWrap}`}
      >
        <Image
          src={icon}
          alt={title}
          width={48}
          height={48}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900 [html.dark_&]:text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 [html.dark_&]:text-slate-300">
        {description}
      </p>
    </div>
  );
}