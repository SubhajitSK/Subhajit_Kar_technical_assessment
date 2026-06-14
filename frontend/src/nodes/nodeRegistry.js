import { InputNode } from './inputNode';
import { OutputNode } from './outputNode';
import { LLMNode } from './llmNode';
import { TextNode } from './textNode';
import {
  FilterNode,
  ConditionNode,
  MergeNode,
  ApiNode,
  DelayNode,
} from './demoNodes';

export const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  filter: FilterNode,
  condition: ConditionNode,
  merge: MergeNode,
  api: ApiNode,
  delay: DelayNode,
};

export const toolbarNodes = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'filter', label: 'Filter' },
  { type: 'condition', label: 'Condition' },
  { type: 'merge', label: 'Merge' },
  { type: 'api', label: 'API Call' },
  { type: 'delay', label: 'Delay' },
];
