import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { BaseNode } from './baseNode';
import { FileText } from 'lucide-react';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
const MIN_WIDTH = 220;
const MIN_HEIGHT = 100;
const MAX_WIDTH = 420;
const HORIZONTAL_PADDING = 24;
const VERTICAL_PADDING = 72;

const parseVariables = (text) => {
  const matches = [...text.matchAll(VARIABLE_REGEX)];
  const seen = new Set();
  const variables = [];

  matches.forEach((match) => {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      variables.push(name);
    }
  });

  return variables;
};

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [dimensions, setDimensions] = useState({ width: MIN_WIDTH, height: MIN_HEIGHT });
  const textareaRef = useRef(null);
  const measureRef = useRef(null);

  const variables = useMemo(() => parseVariables(text), [text]);

  const updateDimensions = useCallback(() => {
    const measureEl = measureRef.current;
    if (!measureEl) return;

    const contentWidth = Math.ceil(measureEl.scrollWidth);
    const contentHeight = Math.ceil(measureEl.scrollHeight);

    setDimensions({
      width: Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, contentWidth + HORIZONTAL_PADDING)),
      height: Math.max(MIN_HEIGHT, contentHeight + VERTICAL_PADDING + variables.length * 4),
    });
  }, [variables.length]);

  useEffect(() => {
    updateDimensions();
    const textarea = textareaRef.current;
    if (textarea && measureRef.current) {
      textarea.style.height = 'auto';
      textarea.style.height = `${measureRef.current.scrollHeight}px`;
    }
  }, [text, updateDimensions]);

  const handles = useMemo(() => {
    const variableHandles = variables.map((variable, index) => {
      const top =
        variables.length === 1
          ? '50%'
          : `${((index + 1) / (variables.length + 1)) * 100}%`;

      return {
        type: 'target',
        position: 'left',
        idSuffix: variable,
        id: `${id}-${variable}`,
        style: { top },
      };
    });

    return [
      ...variableHandles,
      { type: 'source', position: 'right', idSuffix: 'output' },
    ];
  }, [id, variables]);

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={FileText}
      accent="#06b6d4"
      handles={handles}
      style={{ width: dimensions.width, minHeight: dimensions.height }}
    >
      <label className="flex flex-col gap-[5px]">
        <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-vs-text-muted">Text</span>
        <textarea
          ref={textareaRef}
          className="w-full py-[7px] px-2.5 text-[0.8125rem] text-vs-text bg-vs-bg border-[1.5px] border-vs-border rounded-vs-sm outline-none transition-all font-[inherit] resize-none overflow-hidden leading-normal min-h-[38px] focus:border-[var(--node-accent,#6366f1)]"
          style={{
            backgroundColor: 'var(--vs-bg)',
          }}
          value={text}
          rows={1}
          placeholder="Enter text with {{variables}}"
          onChange={(e) => setText(e.target.value)}
          onInput={updateDimensions}
        />
      </label>

      <div
        ref={measureRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          width: MAX_WIDTH - HORIZONTAL_PADDING,
          fontSize: '0.8125rem',
          lineHeight: 1.4,
          padding: '6px 8px',
          fontFamily: 'inherit',
        }}
      >
        {text || ' '}
      </div>

      {variables.length > 0 && (
        <div className="mt-1 p-2 px-2.5 text-vs-text-muted text-xs leading-relaxed rounded-vs-sm border"
          style={{
            backgroundColor: 'color-mix(in srgb, #2e3442 30%, transparent)',
            borderColor: 'color-mix(in srgb, #2e3442 50%, transparent)',
          }}>
          Variables: {variables.map((v) => `{{${v}}}`).join(', ')}
        </div>
      )}
    </BaseNode>
  );
};
