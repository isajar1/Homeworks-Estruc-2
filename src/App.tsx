import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import "./styles/main.scss";

interface MenuNode {
  id: string;
  title: string;
  link: string;
  content: ReactNode;
  children?: MenuNode[];
}

function OverviewCard({
  title,
  text,
  badge,
}: {
  title: string;
  text: string;
  badge: string;
}) {
  return (
    <div className="content-card">
      <span className="badge text-bg-info mb-3">{badge}</span>
      <h2>{title}</h2>
      <p className="mb-0">{text}</p>
    </div>
  );
}

const menuTree: MenuNode[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    link: "/dashboard",
    content: (
      <OverviewCard
        badge="Home"
        title="Dashboard"
        text="Main page for the project. This item belongs to the N-ary menu tree."
      />
    ),
  },
  {
    id: "profile",
    title: "Profile",
    link: "/profile",
    content: (
      <OverviewCard
        badge="User"
        title="Profile"
        text="Profile overview with basic account information."
      />
    ),
    children: [
      {
        id: "account",
        title: "Account",
        link: "/profile/account",
        content: (
          <OverviewCard
            badge="Profile"
            title="Account"
            text="Account settings component rendered from the selected menu node."
          />
        ),
      },
      {
        id: "security",
        title: "Security & Privacy",
        link: "/profile/security",
        content: (
          <OverviewCard
            badge="Profile"
            title="Security & Privacy"
            text="Simple content panel for privacy preferences and security information."
          />
        ),
      },
      {
        id: "notifications",
        title: "Notifications",
        link: "/profile/notifications",
        content: (
          <OverviewCard
            badge="Profile"
            title="Notifications"
            text="Notification center connected to the selected sidebar item."
          />
        ),
      },
    ],
  },
  {
    id: "messages",
    title: "Messages",
    link: "/messages",
    content: (
      <OverviewCard
        badge="Inbox"
        title="Messages"
        text="Messages area rendered as a component from the menu item."
      />
    ),
    children: [
      {
        id: "inbox",
        title: "Inbox",
        link: "/messages/inbox",
        content: (
          <OverviewCard
            badge="Inbox"
            title="Inbox"
            text="You can organize messages in a submenu under Messages."
          />
        ),
      },
      {
        id: "sent",
        title: "Sent",
        link: "/messages/sent",
        content: (
          <OverviewCard
            badge="Inbox"
            title="Sent"
            text="Sent items are also represented by a node with title, link and component."
          />
        ),
      },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    link: "/settings",
    content: (
      <OverviewCard
        badge="Config"
        title="Settings"
        text="General settings page for the sample project."
      />
    ),
    children: [
      {
        id: "theme",
        title: "Theme",
        link: "/settings/theme",
        content: (
          <OverviewCard
            badge="Config"
            title="Theme"
            text="Theme section for changing colors and interface preferences."
          />
        ),
      },
      {
        id: "billing",
        title: "Billing",
        link: "/settings/billing",
        content: (
          <OverviewCard
            badge="Config"
            title="Billing"
            text="Billing information panel rendered inside the screen area."
          />
        ),
      },
    ],
  },
];

function SidebarItem({
  item,
  activeId,
  openIds,
  onToggle,
  onSelect,
  level = 0,
}: {
  item: MenuNode;
  activeId: string;
  openIds: string[];
  onToggle: (id: string) => void;
  onSelect: (item: MenuNode) => void;
  level?: number;
}) {
  const hasChildren = Boolean(item.children?.length);
  const isOpen = openIds.includes(item.id);

  return (
    <div>
      <button
        className={`sidebar-item ${activeId === item.id ? "is-active" : ""}`}
        style={{ paddingLeft: `${1 + level * 1.1}rem` }}
        onClick={() => {
          onSelect(item);
          if (hasChildren) {
            onToggle(item.id);
          }
        }}
      >
        <span>{item.title}</span>
        {hasChildren && <span className="sidebar-arrow">{isOpen ? "-" : "+"}</span>}
      </button>

      {hasChildren && isOpen && (
        <div className="submenu-list">
          {item.children?.map((child) => (
            <SidebarItem
              key={child.id}
              item={child}
              activeId={activeId}
              openIds={openIds}
              onToggle={onToggle}
              onSelect={onSelect}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  const [selectedItem, setSelectedItem] = useState<MenuNode>(menuTree[0]);
  const [openIds, setOpenIds] = useState<string[]>(["profile", "messages"]);

  const totalNodes = useMemo(() => {
    const countNodes = (nodes: MenuNode[]): number =>
      nodes.reduce(
        (total, node) => total + 1 + (node.children ? countNodes(node.children) : 0),
        0
      );

    return countNodes(menuTree);
  }, []);

  const handleToggle = (id: string) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    );
  };

  return (
    <main className="menu-app">
      <section className="menu-hero">
        <div>
          <span className="badge text-bg-info mb-3">Challenge 09</span>
          <h1>N-ary Sidebar Menu</h1>
          <p className="mb-0">
            Sidebar generated from a tree with titles, links, components and submenus.
          </p>
        </div>
        <div className="hero-stats">
          <strong>{totalNodes}</strong>
          <span>menu nodes</span>
        </div>
      </section>

      <section className="menu-layout">
        <aside className="sidebar-panel">
          <div className="sidebar-header">
            <p className="mb-1 text-uppercase small">Menu Tree</p>
            <h2 className="h5 mb-0">Sidebar</h2>
          </div>

          <div className="sidebar-list">
            {menuTree.map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                activeId={selectedItem.id}
                openIds={openIds}
                onToggle={handleToggle}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </aside>

        <section className="content-panel">
          <div className="content-meta">
            <span className="badge text-bg-dark">{selectedItem.title}</span>
            <code>{selectedItem.link}</code>
          </div>

          {selectedItem.content}
        </section>
      </section>
    </main>
  );
}

export default App;
