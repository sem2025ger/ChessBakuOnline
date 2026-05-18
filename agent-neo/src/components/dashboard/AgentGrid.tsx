import React from 'react';
import { useAgentNeoStore } from '../../store/useAgentNeoStore';
import { AgentCard } from './AgentCard';

export const AgentGrid: React.FC = () => {
  const { agents, selectAgent, selectedAgentId } = useAgentNeoStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          isSelected={selectedAgentId === agent.id}
          onClick={() => selectAgent(agent.id)}
        />
      ))}
    </div>
  );
};
