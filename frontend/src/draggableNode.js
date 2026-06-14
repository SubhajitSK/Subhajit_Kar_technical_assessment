export const DraggableNode = ({ type, label, icon: Icon }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      className="group relative flex h-9 min-w-[90px] cursor-grab select-none items-center justify-center gap-1.5 rounded-vs-sm border-[1.5px] border-vs-border bg-vs-surface-elevated px-3 text-[0.8125rem] font-semibold text-vs-text transition-colors duration-200 hover:border-vs-accent hover:bg-vs-surface hover:shadow-vs-sm active:cursor-grabbing"
    >
      <span className="pointer-events-none absolute inset-0 rounded-vs-sm bg-gradient-to-br from-vs-accent/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      {Icon && <Icon size={16} className="relative z-10 flex-shrink-0" />}
      <span className="relative z-10 whitespace-nowrap">{label}</span>
    </div>
  );
};