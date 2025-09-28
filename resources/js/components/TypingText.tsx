import { useState, useEffect } from "react";

interface TypingTextProps {
  text: string;
  speed?: number;
  className?: string;
  cursorColor?: string;
  vscodeStyle?: boolean;
  syntaxType?: 'comment' | 'keyword' | 'string' | 'variable' | 'number' | 'operator';
}

export default function TypingText({ 
  text, 
  speed = 100, 
  className = "font-mono text-xl",
  cursorColor = "#007ACC",
  vscodeStyle = false,
  syntaxType = 'comment'
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typing);
      }
    }, speed);

    const cursorBlink = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typing);
      clearInterval(cursorBlink);
    };
  }, [text, speed]);

  const getVSCodeColor = () => {
    switch (syntaxType) {
      case 'keyword': return '#569cd6';
      case 'string': return '#ce9178';
      case 'comment': return '#6a9955';
      case 'variable': return '#9cdcfe';
      case 'number': return '#b5cea8';
      case 'operator': return '#d4d4d4';
      default: return '#d4d4d4';
    }
  };

  const getVSCodeClass = () => {
    if (!vscodeStyle) return className;
    
    const baseClass = "font-mono text-sm";
    const colorClass = `vscode-${syntaxType}`;
    return `${baseClass} ${colorClass}`;
  };

  return (
    <span className={getVSCodeClass()}>
      {displayedText}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          marginLeft: "2px",
          color: vscodeStyle ? getVSCodeColor() : cursorColor,
          animation: "blink 1s infinite"
        }}
      >
        {cursorVisible ? "|" : ""}
      </span>
    </span>
  );
}
