import { DraggableNode } from './draggableNode';
import { toolbarNodes } from './nodes/nodeRegistry';
import {
  Bot,
  FileInput,
  FileOutput,
  FileText,
  Filter,
  GitBranch,
  Merge,
  Globe,
  Clock3,
} from 'lucide-react';

const nodeIcons = {
  customInput: FileInput,
  llm: Bot,
  customOutput: FileOutput,
  text: FileText,
  filter: Filter,
  condition: GitBranch,
  merge: Merge,
  api: Globe,
  delay: Clock3,
};

export const PipelineToolbar = () => {
  return (
    <div className="py-4 px-6 bg-vs-bg border-b border-vs-border">
      <p className="m-0 mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-vs-text-muted">Drag nodes onto the canvas</p>
      <div className="flex flex-wrap gap-2.5">
        {toolbarNodes.map(({ type, label }) => (
          <DraggableNode 
            key={type} 
            type={type} 
            label={label}
            icon={nodeIcons[type]}
          />
        ))}
      </div>
    </div>
  );
};
