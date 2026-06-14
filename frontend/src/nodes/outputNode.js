import { createNode } from './createNode';
import { FileOutput } from 'lucide-react';

export const OutputNode = createNode({
  title: 'Output',
  icon: FileOutput,
  accent: '#f59e0b',
  handles: [{ type: 'target', position: 'left', idSuffix: 'value' }],
  fields: [
    {
      name: 'outputName',
      label: 'Name',
      type: 'text',
      default: (id) => id.replace('customOutput-', 'output_'),
    },
    {
      name: 'outputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
      ],
    },
  ],
});
