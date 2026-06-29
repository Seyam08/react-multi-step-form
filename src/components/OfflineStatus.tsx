import { WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

function OfflineStatus() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 border-b border-destructive/20 bg-destructive/10 px-4 py-2.5 text-sm text-destructive backdrop-blur-sm"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        <span className="font-semibold">You're currently offline.</span>{" "}
        <span className="opacity-80">
          Please connect to the internet to continue.
        </span>
      </p>
    </div>
  );
}

export { OfflineStatus };
