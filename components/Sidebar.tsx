type SidebarItem = {
  id: string;
  title: string;
  subtitle: string;
};

type SidebarProps = {
  items: SidebarItem[];
  selected: string;
  onSelect: (id: string) => void;
};

export default function Sidebar({ items, selected, onSelect }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <p className="eyebrow">Workspace</p>
        <h2>Navigation</h2>
      </div>

      <nav className="sidebar-list" aria-label="Document navigation">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-item ${selected === item.id ? "active" : ""}`}
            onClick={() => onSelect(item.id)}
          >
            <span>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
