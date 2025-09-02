import React from "react";

export function Sidebar({ className, children, ...props }) {
  return (
    <aside
      className={`flex h-full w-full flex-col bg-black ${className}`}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ className, children, ...props }) {
  return (
    <header
      className={`flex h-14 items-center border-b border-gray-800 px-4 ${className}`}
      {...props}
    >
      {children}
    </header>
  );
}

export function SidebarContent({ className, children, ...props }) {
  return (
    <div
      className={`flex-1 overflow-auto py-4 px-2 scrollbar-thin ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarGroup({ className, children, ...props }) {
  return (
    <div
      className={`pb-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarMenu({ className, children, ...props }) {
  return (
    <nav
      className={`grid gap-2 ${className}`}
      {...props}
    >
      {children}
    </nav>
  );
}

export function SidebarMenuItem({ className, children, ...props }) {
  return (
    <div
      className={`grid gap-0.5 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarMenuButton({ className, children, size = "default", asChild = false, ...props }) {
  const Comp = asChild ? React.Fragment : "button";
  return (
    <Comp
      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-400 transition-colors hover:text-white ${
        size === "lg" ? "py-3" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function SidebarMenuSub({ className, children, ...props }) {
  return (
    <div
      className={`mt-2 grid gap-2 pl-2 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarMenuSubItem({ className, children, ...props }) {
  return (
    <div
      className={`${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarMenuSubButton({ className, children, asChild = false, isActive = false, ...props }) {
  const Comp = asChild ? React.Fragment : "button";
  return (
    <Comp
      className={`flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${isActive ? "border-l-2 border-purple-600 text-white font-medium" : "text-gray-400 hover:text-white"} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function SidebarRail({ className, ...props }) {
  return (
    <div
      className={`absolute right-0 top-0 h-full w-px bg-gray-800 ${className}`}
      {...props}
    />
  );
}