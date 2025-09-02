
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "../ui/sidebar";
import { Link, useLocation } from "react-router";
import { useEffect, useRef } from "react";

// Updated data with proper route URLs
const data = {
  navMain: [
    {
      title: "Getting Started",
      url: "/docs/getting-started",
      items: [
        {
          title: "Installation",
          url: "/docs/getting-started/installation",
        },
      ],
    },
    {
      title: "Components",
      url: "/docs/components",
      items: [
        {
          title: "Animated List",
          url: "/docs/components/component-1",
        },
        {
          title: "Infinite Scroll",
          url: "/docs/components/component-2",
          isActive: true,
        },
        {
          title: "Pill Nav",
          url: "/docs/components/component-3",
        },
      ],
    },
    {
      title: "Animations",
      url: "/docs/animations",
      items: [
        {
          title: "Logo Loop",
          url: "/docs/animations/animation-1",
        },
      ],
    },
    {
      title: "Backgrounds",
      url: "/docs/backgrounds",
      items: [
        {
          title: "Aurora",
          url: "/docs/backgrounds/background-1",
        },
      ],
    },
  ],
};

export function AppSidebar({ onItemClick, ...props }) {
  const location = useLocation();
  const sidebarContentRef = useRef(null);
  
  // Reset scroll position when route changes
  useEffect(() => {
    if (sidebarContentRef.current) {
      sidebarContentRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  return (
    <Sidebar {...props}>
      {/* Header removed as requested */}
      <SidebarContent ref={sidebarContentRef}>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton className="text-gray-500 text-lg font-bold hover:bg-transparent hover:text-gray-500 hover:shadow-none pointer-events-none">
                  {item.title}
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub>
                    {item.items.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title} className="pl-4">
                        <SidebarMenuSubButton 
                          asChild 
                          isActive={location.pathname === subItem.url}
                        >
                          <Link to={subItem.url} onClick={onItemClick}>{subItem.title}</Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}