interface StatusBarProps {
  items: string[];
}

/** Classic explorer status bar: sunken cells with object counts / hints. */
export function StatusBar({ items }: StatusBarProps) {
  return (
    <div className="flex shrink-0 items-center gap-1 border-t border-border bg-background-secondary px-0.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
      {items.map((item, i) => (
        <span
          key={item}
          className={
            i === 0
              ? "min-w-0 flex-1 truncate bevel-pressed px-1.5 py-0.5 text-foreground"
              : "shrink-0 bevel-pressed px-1.5 py-0.5 text-foreground"
          }
        >
          {item}
        </span>
      ))}
    </div>
  );
}
