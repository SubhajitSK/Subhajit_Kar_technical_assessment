import { createNode } from './createNode';
import { Bot } from 'lucide-react';

export const LLMNode = createNode({
  title: 'LLM',
  icon: Bot,
  accent: '#8b5cf6',
  minHeight: 100,
  handles: [
    { type: 'target', position: 'left', idSuffix: 'system', style: { top: '33%' } },
    { type: 'target', position: 'left', idSuffix: 'prompt', style: { top: '66%' } },
    { type: 'source', position: 'right', idSuffix: 'response' },
  ],
  renderContent: () => (
    <p className="mt-1 p-2 px-2.5 text-vs-text-muted text-xs leading-relaxed rounded-vs-sm border"
      style={{
        backgroundColor: 'color-mix(in srgb, #2e3442 30%, transparent)',
        borderColor: 'color-mix(in srgb, #2e3442 50%, transparent)',
      }}>
      Sends system and prompt inputs to a language model and returns a response.
    </p>
  ),
});
