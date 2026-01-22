"use client";

import { Post } from "@/lib/posts";
import { useState, useRef, useEffect } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  MoreVertical,
  Archive,
  Upload,
} from "lucide-react";

interface Props {
  post: Post;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onArchive?: () => void;
  onPublish?: () => void;
   onUnarchive?: () => void;
}

type MenuItemType = {
  key: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
};

export default function PostRow({
  post,
  onView,
  onEdit,
  onDelete,
  onArchive,
  onPublish,
   onUnarchive,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  /* ---------- CLOSE ON OUTSIDE CLICK ---------- */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------- MENU ITEMS (EXPLICIT) ---------- */
  const menuItems: MenuItemType[] = [
    {
      key: "view",
      icon: <Eye size={16} />,
      label: "View Details",
      onClick: onView,
    },
    {
      key: "edit",
      icon: <Pencil size={16} />,
      label: "Edit Post",
      onClick: onEdit,
    },
  ];

  if (post.status === "published" && onArchive) {
  menuItems.push({
    key: "archive",
    icon: <Archive size={16} />,
    label: "Archive",
    onClick: onArchive,
  });
}

if (post.status === "archived" && onUnarchive) {
  menuItems.push({
    key: "unarchive",
    icon: <Upload size={16} />,
    label: "Unarchive",
    onClick: onUnarchive,
  });
}



  menuItems.push({
    key: "delete",
    icon: <Trash2 size={16} />,
    label: "Delete",
    onClick: onDelete,
    danger: true,
  });

  return (
    <div className="flex items-center justify-between border rounded-lg px-4 py-3 hover:bg-gray-50">
      {/* LEFT */}
      <div>
        <h3 className="font-medium">{post.title}</h3>
        <p className="text-sm text-gray-500 capitalize">
          {post.type} · {post.status}
        </p>
      </div>

      {/* RIGHT */}
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((v) => !v)}
          className="p-2 rounded hover:bg-gray-200"
        >
          <MoreVertical size={18} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-md z-20">
            {menuItems.map((item) => (
              <MenuItem
                key={item.key}
                icon={item.icon}
                label={item.label}
                danger={item.danger}
                onClick={() => {
                  item.onClick();
                  setOpen(false);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MenuItem({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-left
        ${danger ? "text-red-600 hover:bg-red-50" : "hover:bg-gray-100"}`}
    >
      {icon}
      {label}
    </button>
  );
}
