import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { parsePipeline } from './services/pipelineService';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

const ResultModal = ({ isOpen, onClose, result }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur flex items-center justify-center z-[1000] animate-fadeIn" onClick={onClose}>
      <div className="bg-vs-surface border-[1.5px] border-vs-border rounded-xl shadow-vs-lg shadow-[0_0_0_1px_rgba(255,255,255,0.05)] max-w-[540px] w-[90%] animate-slideUp overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between py-6 px-7 border-b border-vs-border bg-gradient-to-b from-vs-surface-elevated to-vs-surface">
          <h2 className="m-0 text-[1.375rem] font-bold tracking-tight bg-gradient-to-br from-vs-text to-vs-accent-hover bg-clip-text text-transparent">Pipeline Analysis</h2>
          <button className="w-8 h-8 flex items-center justify-center bg-transparent border-none rounded-vs-sm text-vs-text-muted text-[28px] leading-none cursor-pointer transition-all hover:bg-vs-surface-elevated hover:text-vs-text" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="p-7">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4 p-5 bg-vs-bg border-[1.5px] border-vs-border rounded-vs transition-all hover:border-vs-accent hover:translate-x-1">
              <div className="w-12 h-12 flex items-center justify-center text-2xl bg-vs-surface-elevated rounded-vs flex-shrink-0">📦</div>
              <div className="flex-1 min-w-0">
                <div className="text-[0.8125rem] font-semibold uppercase tracking-wider text-vs-text-muted mb-1">Nodes</div>
                <div className="text-2xl font-bold text-vs-text tracking-tight">{result.num_nodes}</div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 bg-vs-bg border-[1.5px] border-vs-border rounded-vs transition-all hover:border-vs-accent hover:translate-x-1">
              <div className="w-12 h-12 flex items-center justify-center text-2xl bg-vs-surface-elevated rounded-vs flex-shrink-0">🔗</div>
              <div className="flex-1 min-w-0">
                <div className="text-[0.8125rem] font-semibold uppercase tracking-wider text-vs-text-muted mb-1">Edges</div>
                <div className="text-2xl font-bold text-vs-text tracking-tight">{result.num_edges}</div>
              </div>
            </div>
            <div className={`flex items-start gap-4 p-5 border-[1.5px] rounded-vs transition-all hover:translate-x-1 ${result.is_dag ? 'bg-vs-success/8 border-vs-success/30 hover:border-vs-success' : 'bg-vs-warning/8 border-vs-warning/30 hover:border-vs-warning'}`}>
              <div className={`w-12 h-12 flex items-center justify-center text-2xl rounded-vs flex-shrink-0 ${result.is_dag ? 'bg-vs-success/20 text-vs-success' : 'bg-vs-warning/20 text-vs-warning'}`}>
                {result.is_dag ? '✓' : '✗'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[0.8125rem] font-semibold uppercase tracking-wider text-vs-text-muted mb-1">Pipeline Status</div>
                <div className={`text-2xl font-bold tracking-tight ${result.is_dag ? 'text-vs-success' : 'text-vs-warning'}`}>
                  {result.is_dag ? 'Valid DAG' : 'Contains Cycles'}
                </div>
                {!result.is_dag && (
                  <div className="mt-1.5 text-[0.8125rem] text-vs-text-muted leading-snug">
                    Your pipeline contains circular dependencies
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end py-5 px-7 border-t border-vs-border bg-vs-bg">
          <button className="py-2.5 px-6 text-[0.9375rem] font-semibold text-vs-text bg-vs-surface-elevated border-[1.5px] border-vs-border rounded-vs cursor-pointer transition-all hover:bg-vs-surface hover:border-vs-accent hover:text-vs-accent hover:-translate-y-px" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const data = await parsePipeline(nodes, edges);

      setResult(data);
      setModalOpen(true);
    } catch (error) {
      alert(
        `Failed to submit pipeline.\n\n` +
        `Error: ${error.message}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="flex items-center gap-2 py-2 px-5 bg-gradient-to-br from-vs-accent to-purple-600 border-none rounded-vs-sm text-white text-sm font-semibold cursor-pointer transition-all shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:not-disabled:-translate-y-px hover:not-disabled:shadow-[0_6px_20px_rgba(99,102,241,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
        onClick={handleSubmit}
        disabled={isSubmitting}
      >
        <span className="text-base">✓</span>
        {isSubmitting ? 'Submitting...' : 'Submit Pipeline'}
      </button>
      <ResultModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        result={result}
      />
    </>
  );
};
