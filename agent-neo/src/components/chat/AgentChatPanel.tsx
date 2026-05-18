import React, { useState } from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { AgentRole, AgentMessage } from '../../agents/types';
import { Send, User, Cpu, Tag, Bot } from 'lucide-react';
import { clsx } from 'clsx';

export const AgentChatPanel: React.FC = () => {
  const { agents, selectedAgentId, sendMessageToAgent, knowledgeItems } = useAgentNeoStore();
  const [input, setInput] = useState('');

  const agent = agents.find(a => a.id === selectedAgentId);

  const handleSend = () => {
    if (input.trim() && selectedAgentId) {
      sendMessageToAgent(selectedAgentId, input);
      setInput('');
    }
  };

  if (!agent) return null;

  return (
    <div className="card-premium h-[600px] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-border bg-slate-900/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm">{agent.name}</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">{agent.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={clsx(
            "w-2 h-2 rounded-full",
            agent.status === 'completed' ? "bg-green-500" : "bg-slate-600"
          )} />
          <span className="text-[10px] font-bold uppercase text-slate-500">{agent.status}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-premium">
        {agent.chatHistory.length === 0 && (
          <div className="text-center py-10 opacity-30">
            <MessageSquare className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">No messages yet. Start a conversation with {agent.name}.</p>
          </div>
        )}
        {agent.chatHistory.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>

      <div className="p-4 border-t border-border bg-slate-900/30">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Message ${agent.name}...`}
            className="w-full bg-slate-900 border border-border rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute right-2 top-1.5 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ChatMessage: React.FC<{ message: AgentMessage }> = ({ message }) => {
  const isUser = message.sender === 'user';
  const { knowledgeItems } = useAgentNeoStore();

  return (
    <div className={clsx("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      <div className={clsx(
        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
        isUser ? "bg-slate-700" : "bg-primary/20"
      )}>
        {isUser ? <User className="w-4 h-4 text-slate-300" /> : <Cpu className="w-4 h-4 text-primary" />}
      </div>
      <div className={clsx(
        "max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed",
        isUser ? "bg-slate-800 text-slate-100 rounded-tr-none" : "bg-card border border-border text-slate-200 rounded-tl-none"
      )}>
        {message.content}
        {message.usedKnowledgeIds && message.usedKnowledgeIds.length > 0 && (
          <div className="mt-3 pt-2 border-t border-border/50 flex flex-wrap gap-2">
            <span className="text-[9px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <Tag className="w-3 h-3" />
              Used Knowledge:
            </span>
            {message.usedKnowledgeIds.map(id => {
              const k = knowledgeItems.find(item => item.id === id);
              return (
                <span key={id} className="text-[9px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10">
                  {k?.title || id}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

import { MessageSquare } from 'lucide-react';
