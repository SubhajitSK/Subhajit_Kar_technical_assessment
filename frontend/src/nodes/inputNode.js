import { createNode } from './createNode';
import { FileInput } from 'lucide-react';

export const InputNode = createNode({
  title: 'Input',
  icon: FileInput,
  accent: '#22c55e',
  handles: [{ type: 'source', position: 'right', idSuffix: 'value' }],
  fields: [
    {
      name: 'inputName',
      label: 'Name',
      type: 'text',
      default: (id) => id.replace('customInput-', 'input_'),
    },
    {
      name: 'inputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
    },
  ],
});
