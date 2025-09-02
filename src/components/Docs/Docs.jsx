import { AppSidebar } from "./Sidebar";
import { Outlet, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";

function Docs() {
  const location = useLocation();
  const mainContentRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Reset scroll position when route changes
  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const toggleSidebar = () => {
    console.log("Toggling sidebar from:", isSidebarOpen, "to:", !isSidebarOpen);
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="relative w-full h-screen bg-background text-foreground">
      <div className="flex h-full pt-24 px-0 md:px-14">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-64 h-full bg-sidebar-primary border-r border-gray-800">
          <AppSidebar onItemClick={toggleSidebar} />
        </div>

        {/* Mobile sidebar overlay */}
        {isSidebarOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={toggleSidebar}
            />
            <div className="lg:hidden fixed left-0 top-24 bottom-0 w-64 bg-sidebar-primary border-r border-gray-800 z-50">
              <AppSidebar onItemClick={toggleSidebar} />
            </div>
          </>
        )}

        <div
          ref={mainContentRef}
          className="flex-1 overflow-auto py-8 px-4 md:pr-8 md:px-0 bg-background scrollbar-thin"
        >
          {/* Mobile sidebar toggle button */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden mb-6 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-200 shadow-lg border border-gray-700"
            aria-label="Toggle sidebar"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10V9a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </button>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Docs;
