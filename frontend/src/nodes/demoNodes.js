//  * Built using the createNode factory abstraction to ensure
//  * consistent UI, behavior, and maintainability across all nodes.

import { createNode } from './createNode';
import { Filter, GitBranch, Merge, Globe, Clock3 } from 'lucide-react';

export const FilterNode = createNode({
  title: 'Filter',
  icon: Filter,
  accent: '#14b8a6',
  handles: [
    { type: 'target', position: 'left', idSuffix: 'input' },
    { type: 'source', position: 'right', idSuffix: 'output' },
  ],
  fields: [
    {
      name: 'condition',
      label: 'Condition',
      type: 'text',
      default: 'item => item.active',
      placeholder: 'Filter expression',
    },
    {
      name: 'mode',
      label: 'Mode',
      type: 'select',
      default: 'include',
      options: [
        { value: 'include', label: 'Include matches' },
        { value: 'exclude', label: 'Exclude matches' },
      ],
    },
  ],
});

export const ConditionNode = createNode({
  title: 'Condition',
  icon: GitBranch,
  accent: '#eab308',
  minHeight: 110,
  handles: [
    { type: 'target', position: 'left', idSuffix: 'input' },
    { type: 'source', position: 'right', idSuffix: 'true', style: { top: '35%' } },
    { type: 'source', position: 'right', idSuffix: 'false', style: { top: '65%' } },
  ],
  fields: [
    {
      name: 'expression',
      label: 'If',
      type: 'text',
      default: 'value > 0',
      placeholder: 'Boolean expression',
    },
  ],
  description: 'Routes to True (top) or False (bottom) output handles.',
});

export const MergeNode = createNode({
  title: 'Merge',
  icon: Merge,
  accent: '#64748b',
  minHeight: 120,
  handles: [
    { type: 'target', position: 'left', idSuffix: 'a', style: { top: '25%' } },
    { type: 'target', position: 'left', idSuffix: 'b', style: { top: '50%' } },
    { type: 'target', position: 'left', idSuffix: 'c', style: { top: '75%' } },
    { type: 'source', position: 'right', idSuffix: 'merged' },
  ],
  fields: [
    {
      name: 'strategy',
      label: 'Strategy',
      type: 'select',
      default: 'concat',
      options: [
        { value: 'concat', label: 'Concatenate' },
        { value: 'zip', label: 'Zip' },
        { value: 'merge', label: 'Deep merge' },
      ],
    },
  ],
});

export const ApiNode = createNode({
  title: 'API Call',
  icon: Globe,
  accent: '#3b82f6',
  handles: [
    { type: 'target', position: 'left', idSuffix: 'payload' },
    { type: 'source', position: 'right', idSuffix: 'response' },
  ],
  fields: [
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      default: 'https://api.example.com/data',
      placeholder: 'Endpoint URL',
    },
    {
      name: 'method',
      label: 'Method',
      type: 'select',
      default: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ],
    },
  ],
});

export const DelayNode = createNode({
  title: 'Delay',
  icon: Clock3,
  accent: '#a855f7',
  handles: [
    { type: 'target', position: 'left', idSuffix: 'input' },
    { type: 'source', position: 'right', idSuffix: 'output' },
  ],
  fields: [
    {
      name: 'seconds',
      label: 'Seconds',
      type: 'number',
      default: '1',
      min: 0,
      max: 3600,
    },
    {
      name: 'unit',
      label: 'Unit',
      type: 'select',
      default: 'seconds',
      options: [
        { value: 'seconds', label: 'Seconds' },
        { value: 'minutes', label: 'Minutes' },
      ],
    },
  ],
});
