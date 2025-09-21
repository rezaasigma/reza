"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Terminal, Bot, ChevronRight, X } from "lucide-react";
import { useTypingEffect } from "@/hooks/use-typing-effect";
import { useTerminal } from "@/hooks/use-terminal";
import { cn } from "@/lib/utils";
import { Button } from "./button";

const WelcomeMessage = () => {
  const text = "Terminal activated. Type 'help' for a list of commands.";
  const displayedText = useTypingEffect(text, 20);
  return <p>{displayedText}</p>;
};

interface CommandOutputProps {
  output: string;
}
const CommandOutput = ({ output }: CommandOutputProps) => {
  const displayedText = useTypingEffect(output, 10);
  return (
    <div
      className="whitespace-pre-wrap"
      dangerouslySetInnerHTML={{ __html: displayedText }}
    />
  );
};

const commands: { [key: string]: string } = {
    help: `Available commands:\n  <span class="text-accent">help</span>      - Show this help message\n  <span class="text-accent">skills</span>    - Display my skill set\n  <span class="text-accent">contact</span>   - Show contact information\n  <span class="text-accent">clear</span>     - Clear the terminal screen\n  <span class="text-accent">exit</span>      - Close the terminal`,
    skills: `My skills include:\n- <span class="text-primary">Languages:</span> TypeScript, Python, C#\n- <span class="text-primary">Frameworks:</span> React, Next.js, Node.js\n- <span class="text-primary">3D/Game Dev:</span> Unity, Blender, Three.js\n- <span class="text-primary">Tools:</span> Git, Docker, Figma`,
    contact: `You can reach me at:\n- <span class="text-primary">Email:</span> thoriza.maali@email.com\n- <span class="text-primary">LinkedIn:</span> /in/thoriza-maali`,
    exit: "Deactivating terminal...",
    clear: "",
};


export default function InteractiveTerminal() {
  const { isOpen, setIsOpen, toggleTerminal } = useTerminal();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ type: 'input' | 'output'; content: string }[]>([]);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCommand = useCallback((command: string) => {
    const newHistory = [...history, { type: 'input' as const, content: command }];
    const cmd = command.toLowerCase().trim();
    
    if (cmd === 'clear') {
        setHistory([]);
        return;
    } else if (cmd === 'exit') {
        newHistory.push({ type: 'output', content: commands[cmd] });
        setTimeout(() => setIsOpen(false), 1000);
    } else {
        const output = commands[cmd] || `Command not found: ${cmd}. Type 'help'.`;
        newHistory.push({ type: 'output', content: output });
    }
    setHistory(newHistory);
  }, [history, setIsOpen]);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);
  
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;
    handleCommand(input);
    setInput("");
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm transition-opacity duration-300",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
      onClick={() => setIsOpen(false)}
    >
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 h-2/3 transform transition-transform duration-500 ease-in-out md:h-1/2 md:left-1/4 md:right-1/4 md:bottom-1/4 rounded-t-lg md:rounded-lg overflow-hidden border-t-2 md:border-2 border-primary glow",
          isOpen ? "translate-y-0" : "translate-y-full"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-full flex-col bg-background/90">
          <header className="flex items-center justify-between bg-primary/10 p-2 text-sm font-code">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-primary" />
              <span>MTM-TERMINAL</span>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={toggleTerminal}>
              <X className="h-4 w-4" />
            </Button>
          </header>
          <div className="flex-1 overflow-y-auto p-4 font-code text-sm" onClick={() => inputRef.current?.focus()}>
            <div className="flex items-start gap-2 text-primary">
              <Bot className="h-5 w-5 flex-shrink-0" />
              <WelcomeMessage />
            </div>
            {history.map((item, index) => (
              <div key={index} className="mt-2">
                {item.type === 'input' ? (
                  <div className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-accent" />
                    <span>{item.content}</span>
                  </div>
                ) : (
                  item.content && (
                    <div className="flex items-start gap-2 text-primary">
                      <Bot className="h-5 w-5 flex-shrink-0" />
                      <CommandOutput output={item.content} />
                    </div>
                  )
                )}
              </div>
            ))}
            <div ref={endOfHistoryRef} />
          </div>
          <form onSubmit={handleSubmit} className="flex items-center border-t border-primary/20 p-2 font-code">
            <ChevronRight className="h-5 w-5 text-accent" />
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
              placeholder="Enter command..."
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
