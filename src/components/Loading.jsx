export default function Loading({ text = "Loading..." }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-400"></div>

      <p className="mt-4 text-sm font-semibold text-emerald-400">
        {text}
      </p>
    </div>
  );
}