import { useEffect, useRef, useState } from "react";

interface StreamingMessageProps {
  message: string;
  onComplete?: () => void;
}

const StreamingMessage: React.FC<StreamingMessageProps> = ({
  message,
  onComplete,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const textRef = useRef(""); // Track text manually

  useEffect(() => {
    textRef.current = ""; // Reset text
    setDisplayedText(""); // Reset state
    let index = 0;

    const interval = setInterval(() => {
      if (index < message.length) {
        textRef.current += message[index];
        setDisplayedText(textRef.current); // Update state from ref
        index++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, 10);

    return () => clearInterval(interval);
  }, [message]);

  return displayedText;
};

export default StreamingMessage;
