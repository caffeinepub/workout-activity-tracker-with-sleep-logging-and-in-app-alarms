export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/assets/generated/app-logo.dim_512x512.png"
        alt="FitTrack Logo"
        className="h-9 w-9 object-contain"
      />
      <div className="flex flex-col">
        <span className="font-bold text-lg leading-none">FitTrack</span>
        <span className="text-xs text-muted-foreground leading-none mt-0.5">
          Your Fitness Companion
        </span>
      </div>
    </div>
  );
}
