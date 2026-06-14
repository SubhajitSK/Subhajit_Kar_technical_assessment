//  * BaseNode - Foundation Component for All Nodes
//  * Provides consistent structure, styling, and handle management for pipeline nodes.
//  * All nodes should use this component as their base for visual consistency.

import { Trash2 } from 'lucide-react';
import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export const BaseNode = ({
  id,
  title,
  icon,
  accent = '#6366f1',
  handles = [],
  children,
  style = {},
  className = '',
}) => {
  const { deleteElements } = useReactFlow();

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div
      className={`relative bg-vs-surface border-[1.5px] border-vs-border rounded-vs shadow-vs min-w-[220px] text-[0.8125rem] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-0.5 before:bg-gradient-to-r before:from-[var(--node-accent,#6366f1)] before:to-transparent before:opacity-0 before:transition-opacity before:duration-200 hover:shadow-vs-lg group ${className}`.trim()}
      style={{
        '--node-accent': accent,
        ...style,
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id || `${id}-${handle.idSuffix}`}
          type={handle.type}
          position={positionMap[handle.position] || Position.Right}
          id={handle.id || `${id}-${handle.idSuffix}`}
          style={handle.style}
          className={handle.className}
        />
      ))}

      <button
        onClick={handleDelete}
        className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-md text-vs-text-muted bg-transparent hover:bg-vs-danger/15 hover:text-vs-danger opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 cursor-pointer"
        title="Delete node"
      >
        <Trash2 className='h-4 w-4' />
      </button>

      <div
        className="flex items-center gap-2.5 py-3 px-3.5 border-b border-vs-border rounded-t-vs"
        style={{
          background: 'linear-gradient(90deg, color-mix(in srgb, var(--node-accent, #6366f1) 20%, transparent) 0%, transparent 100%)'
        }}
      >
        {icon && (
          typeof icon === 'string' ? (
            <span
              className="text-[1.125rem] leading-none"
              style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
            >
              {icon}
            </span>
          ) : (
            (() => {
              const Icon = icon;
              return (
                <Icon
                  size={18}
                  className="shrink-0 text-white"
                  style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
                />
              );
            })()
          )
        )}
        <span className="font-bold text-sm text-vs-text tracking-tight">{title}</span>
      </div>

      {children && <div className="py-3 px-3.5 pb-3.5 flex flex-col gap-2.5">{children}</div>}
    </div>
  );
};
