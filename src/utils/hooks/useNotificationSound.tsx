import { useCallback, useRef } from "react";

export function useNotificationSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playNotification = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/sounds/notification_chime.wav");

      audio.preload = "auto";

      audioRef.current = audio;
    }

    const audio = audioRef.current;

    // Restart the sound if it is already playing.
    audio.currentTime = 0;

    void audio.play().catch((error: unknown) => {
      if (
        error instanceof DOMException &&
        error.name === "NotAllowedError"
      ) {
        // The browser may require a user interaction first.
        return;
      }

      console.warn("Could not play notification sound:", error);
    });
  }, []);

  return playNotification;
}