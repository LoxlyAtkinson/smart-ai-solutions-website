'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTOMATION_COMMANDS = [
  { command: '> Analyzing customer inquiries...', output: '✓ 500+ inquiries processed' },
  { command: '> Generating sales reports...', output: '✓ Reports generated in 2.3 seconds' },
  { command: '> Scheduling follow-ups...', output: '✓ 47 follow-ups scheduled' },
  { command: '> Optimizing workflows...', output: '✓ 23% efficiency improvement detected' },
  { command: '> Processing invoices...', output: '✓ 128 invoices auto-processed' },
  { command: '> Training AI model...', output: '✓ Model accuracy: 97.8%' },
];

export default function AIAutomationConsole() {
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const [logs, setLogs] = useState<Array<{ command: string; output: string }>>([]);

  const currentCommand = AUTOMATION_COMMANDS[currentCommandIndex];

  const typeCommand = useCallback(() => {
    const command = currentCommand.command;
    let charIndex = 0;
    setIsTyping(true);
    setShowOutput(false);
    setDisplayedText('');

    const typeInterval = setInterval(() => {
      if (charIndex < command.length) {
        setDisplayedText(command.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);

        // Show output after a brief pause
        setTimeout(() => {
          setShowOutput(true);

          // Add to logs and move to next command after a pause
          setTimeout(() => {
            setLogs(prev => {
              const newLogs = [...prev, { command: currentCommand.command, output: currentCommand.output }];
              // Keep only last 3 logs
              return newLogs.slice(-3);
            });
            setCurrentCommandIndex(prev => (prev + 1) % AUTOMATION_COMMANDS.length);
          }, 1500);
        }, 500);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentCommand]);

  useEffect(() => {
    const cleanup = typeCommand();
    return cleanup;
  }, [currentCommandIndex, typeCommand]);

  return (
    <div className="relative">
      {/* Console Container */}
      <div className="bg-theme-secondary rounded-2xl border border-theme-primary overflow-hidden shadow-lg">
        {/* Console Header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-theme-tertiary border-b border-theme-primary">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-theme-tertiary text-sm font-mono ml-2">AI Automation Console</span>
        </div>

        {/* Console Body */}
        <div className="p-6 font-mono text-sm min-h-[280px] bg-[#0d1117] dark:bg-[#0d1117]">
          {/* Previous logs */}
          <div className="space-y-2 mb-4">
            {logs.map((log, index) => (
              <div key={index} className="animate-fade-in-up">
                <div className="text-gray-400">{log.command}</div>
                <div className="text-green-400 pl-4">{log.output}</div>
              </div>
            ))}
          </div>

          {/* Current command being typed */}
          <div className="text-cyan-400">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse"></span>
            )}
          </div>

          {/* Output */}
          {showOutput && (
            <div className="text-green-400 pl-4 animate-fade-in-up">
              {currentCommand.output}
            </div>
          )}
        </div>

        {/* Stats Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-theme-tertiary border-t border-theme-primary">
          <div className="flex items-center gap-4 text-xs text-theme-tertiary">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live
            </span>
            <span>Tasks: {(currentCommandIndex + 1) * 47}</span>
            <span>Efficiency: +2000%</span>
          </div>
          <div className="text-xs text-accent-cyan">
            Powered by AI
          </div>
        </div>
      </div>

      {/* Decorative glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl -z-10"></div>
    </div>
  );
}
