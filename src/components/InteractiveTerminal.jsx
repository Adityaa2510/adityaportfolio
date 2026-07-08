import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';

export const InteractiveTerminal = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState([
    { type: 'system', text: 'fsociety daemon v1.0 (encrypted)' },
    { type: 'system', text: 'Type "help", "whoami", or "fsociety". Try "ai [prompt]" if you trust the machine.' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = async (e) => {
    if (e.key === 'Enter' && input.trim() && !isProcessing) {
      const rawInput = input.trim();
      const cmd = rawInput.toLowerCase();
      
      setHistory(prev => [...prev, { type: 'user', text: rawInput }]);
      setInput('');
      setIsProcessing(true);

      let response = '';

      if (cmd === 'help') {
        response = 'Available commands:\n- about: View operator details\n- skills: List tactical arsenal\n- projects: View active directives\n- contact: Get comm channels\n- news: Fetch latest cyber intelligence\n- blogs: View operator logs\n- ai [prompt]: Query the on-board DevSecOps AI\n- whoami: Identity check\n- fsociety: Execute protocol\n- clear: Purge terminal history';
      } else if (cmd === 'about') {
        response = 'DevSecOps Engineer focused on building secure, scalable cloud infrastructure.';
      } else if (cmd === 'skills') {
        response = 'AWS, Kubernetes, Terraform, Python, Docker, Security Auditing...';
      } else if (cmd === 'projects') {
        response = '1. Zero-Trust Cloud Architecture\n2. Automated K8s Security Scanner\n3. Real-time SIEM Dashboard';
      } else if (cmd === 'contact') {
        response = 'Email: secure@engineer.com | GitHub: @cyber-dev';
      } else if (cmd === 'news') {
        response = '[INTEL FEED]\n> Critical Zero-Day Exploit found in legacy protocol X.\n> Quantum-resistant encryption adoption rises by 40% globally.\n> Major cloud provider introduces new eBPF monitoring tools.';
      } else if (cmd === 'whoami') {
        response = 'Just a guy trying to save the world.';
      } else if (cmd === 'fsociety') {
        response = 'We are finally awake.\nWe are finally alive.\nControl is an illusion.';
      } else if (cmd === 'blogs') {
        response = '[OPERATOR LOGS]\n1. "Hardening Kubernetes Clusters in 2026"\n2. "The Shift-Left Paradigm: Integrating Security in CI/CD"\n3. "Zero-Trust Architecture: A Practical Guide"\n(Use external comms to request full access)';
      } else if (cmd === 'clear') {
        setHistory([]);
        setIsProcessing(false);
        return;
      } else if (cmd.startsWith('ai ')) {
        const prompt = rawInput.substring(3).trim();
        if (!prompt) {
          response = 'Error: AI requires a prompt. Usage: ai [your question]';
        } else {
          setHistory(prev => [...prev, { type: 'system', text: 'Initiating AI neural link...' }]);
          try {
            const apiKey = "";
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
            const payload = {
              contents: [{ parts: [{ text: prompt }] }],
              systemInstruction: {
                parts: [{ text: "You are Mr. Robot, an alternate personality residing in Elliot Alderson's terminal. Keep responses concise, cynical, anti-corporate, and hacker-themed." }]
              },
            };
            const res = await fetch(apiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.candidates && data.candidates[0].content.parts[0].text) {
              response = "[MR. ROBOT]: " + data.candidates[0].content.parts[0].text;
            } else {
              response = 'AI neural link failed: Unexpected response matrix.';
            }
          } catch (err) {
            response = 'AI neural link failed: Connection dropped.';
          }
        }
      } else {
        response = `Command not found: ${cmd}. Type "help" for a list of commands.`;
      }

      if (response) {
        setHistory(prev => {
            const newHistory = [...prev];
            if (newHistory.length > 0 && newHistory[newHistory.length - 1].text === 'Initiating AI neural link...') {
                newHistory.pop();
            }
            return [...newHistory, { type: 'system', text: response }];
        });
      }
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 w-96 h-96 bg-[#1a1a1a]/95 backdrop-blur-xl border border-[#2D2D2D] shadow-[0_0_30px_rgba(0,0,0,0.8)] z-40 flex flex-col overflow-hidden font-mono text-[12px]"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-[#121414] border-b border-[#2D2D2D]">
            <div className="flex items-center gap-2 text-[#c6c6c6]">
              <Terminal className="w-4 h-4" />
              <span className="uppercase tracking-widest text-[10px]">elliot@fsociety:~</span>
            </div>
            <button onClick={onClose} className="text-[#c6c6c6] hover:text-[#00FF41] transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
            {history.map((line, i) => (
              <div key={i} className={`mb-3 ${line.type === 'user' ? 'text-[#00FF41]' : 'text-[#c6c6c6]'}`}>
                {line.type === 'user' ? '> ' : ''}
                <span className="whitespace-pre-line">{line.text}</span>
              </div>
            ))}
            <div className="flex items-center mt-2">
              <span className="text-[#00FF41] mr-2">{'>'}</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                autoFocus
                disabled={isProcessing}
                className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0 disabled:opacity-50"
                spellCheck="false"
                placeholder={isProcessing ? "Processing..." : ""}
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
