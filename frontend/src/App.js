import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="h-screen w-screen flex overflow-hidden">
      <div className="w-sidebar bg-vs-sidebar border-r border-vs-border flex flex-col flex-shrink-0">
        <div className="p-5 border-b border-vs-border">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-vs-accent via-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-indigo-500/25">
                V
              </div>
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-vs-accent to-purple-600 opacity-20 blur-md" />
            </div>

            <div>
              <h1 className="text-white font-semibold text-base leading-none">
                VectorShift
              </h1>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 px-3 flex flex-col gap-1">
          <a href="#" className="flex items-center gap-3 py-2.5 px-3 rounded-vs-sm text-vs-text-muted no-underline text-sm font-medium transition-all bg-vs-surface hover:text-vs-text">
            <span className="text-base w-5 flex items-center justify-center">⚡</span>
            <span className="flex-1">Pipelines</span>
          </a>
        </nav>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="py-4 px-6 border-b border-vs-border bg-vs-surface">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="m-0 text-xl font-bold tracking-tight text-vs-text">Pipeline Builder</h1>
              <p className="mt-0.5 mb-0 text-[0.8125rem] text-vs-text-muted">Build, connect, and validate your workflow pipeline</p>
            </div>
            <SubmitButton />
          </div>
        </header>
        <PipelineToolbar />
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
