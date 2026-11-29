"use client";

export default function Disclaimer({ text }: { text: string }) {
  return (
    <div className="bg-orange-50 border-t border-orange-200 px-4 py-3">
      <p className="text-xs text-orange-700 leading-relaxed text-center">
        ⚠️ {text}
      </p>
    </div>
  );
}
