//  * createNode - Node Abstraction Factory
//  * Creates a reusable React Flow node component with standardized structure.
//  * This abstraction allows for rapid node creation with minimal boilerplate.

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const createNode = ({
  title,
  icon,
  accent,
  handles = [],
  fields = [],
  renderContent,
  description,
  minWidth = 220,
  minHeight = 80,
}) => {
  const NodeComponent = ({ id, data }) => {
    const [fieldValues, setFieldValues] = useState(() => {
      const initial = {};
      fields.forEach((field) => {
        initial[field.name] =
          data?.[field.name] ??
          (typeof field.default === 'function'
            ? field.default(id, data)
            : field.default ?? '');
      });
      return initial;
    });

    const handleFieldChange = (name, value) => {
      setFieldValues((prev) => ({ ...prev, [name]: value }));
    };

    const resolvedHandles = handles.map((handle) => ({
      ...handle,
      id: handle.id || `${id}-${handle.idSuffix}`,
    }));

    const fieldElements = fields.map((field) => {
      const value = fieldValues[field.name];

      if (field.type === 'select') {
        return (
          <label key={field.name} className="flex flex-col gap-[5px]">
            <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-vs-text-muted">{field.label}</span>
            <select
              className="w-full px-3 py-2 text-sm text-vs-text bg-vs-surface border border-vs-border rounded-md outline-none transition-colors   focus:border-vs-accent"
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            >
              {field.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-vs-surface text-vs-text">
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        );
      }

      if (field.type === 'number') {
        return (
          <label key={field.name} className="flex flex-col gap-[5px]">
            <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-vs-text-muted">{field.label}</span>
            <input
              className="w-full py-[7px] px-2.5 text-[0.8125rem] text-vs-text bg-vs-bg border-[1.5px] border-vs-border rounded-vs-sm outline-none transition-all font-[inherit] focus:border-[var(--node-accent,#6366f1)]"
              style={{
                backgroundColor: 'var(--vs-bg)',
              }}
              type="number"
              value={value}
              min={field.min}
              max={field.max}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            />
          </label>
        );
      }

      return (
        <label key={field.name} className="flex flex-col gap-[5px]">
          <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-vs-text-muted">{field.label}</span>
          <input
            className="w-full py-[7px] px-2.5 text-[0.8125rem] text-vs-text bg-vs-bg border-[1.5px] border-vs-border rounded-vs-sm outline-none transition-all font-[inherit] focus:border-[var(--node-accent,#6366f1)]"
            style={{
              backgroundColor: 'var(--vs-bg)',
            }}
            type="text"
            value={value}
            placeholder={field.placeholder}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
          />
        </label>
      );
    });

    return (
      <BaseNode
        id={id}
        title={title}
        icon={icon}
        accent={accent}
        handles={resolvedHandles}
        style={{ minWidth, minHeight }}
      >
        {renderContent
          ? renderContent({ id, data, fieldValues, handleFieldChange })
          : fieldElements}
        {description && <p className="mt-1 p-2 px-2.5 text-vs-text-muted text-xs leading-relaxed rounded-vs-sm border"
          style={{
            backgroundColor: 'color-mix(in srgb, #2e3442 30%, transparent)',
            borderColor: 'color-mix(in srgb, #2e3442 50%, transparent)',
          }}>{description}</p>}
      </BaseNode>
    );
  };

  NodeComponent.displayName = `${title.replace(/\s+/g, '')}Node`;
  return NodeComponent;
};
