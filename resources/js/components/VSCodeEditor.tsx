import TypingText from './TypingText';

interface VSCodeEditorProps {
  children: React.ReactNode;
  fileName?: string;
  className?: string;
}

export default function VSCodeEditor({ 
  children, 
  fileName = "portfolio.js",
  className = ""
}: VSCodeEditorProps) {
  return (
    <div className={`vscode-editor ${className}`}>
      <div className="vscode-header">
        <div className="vscode-dot red"></div>
        <div className="vscode-dot yellow"></div>
        <div className="vscode-dot green"></div>
        <div className="vscode-title">{fileName}</div>
      </div>
      <div className="vscode-content">
        {children}
      </div>
    </div>
  );
}
