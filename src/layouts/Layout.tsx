import { Package, Plus, Menu, X,  } from "lucide-react";
import { Suspense, useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { Logo } from "../components/Logo";

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: Package, label: "Productos", path: "/" },
    { icon: Plus, label: "Nuevo Producto", path: "/productos/nuevo" },
  ];

  return (
    <div className="flex h-screen bg-[#0A0E1A] text-[#E4E7EB] overflow-hidden">
      {/* Overlay (mobile) */}
      <div
        className={`fixed inset-0 z-20 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-[#13182B]/95 backdrop-blur border-r border-white/5 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-white/5">
          <Logo />

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-3 py-6 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-[#00ED64]/10 text-[#00ED64] font-semibold"
                    : "text-[#9CA3AF] hover:text-[#E4E7EB] hover:bg-white/5"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 bg-[#00ED64] rounded-r" />
                  )}
                  <item.icon
                    className={`w-5 h-5 ${
                      isActive ? "text-[#00ED64]" : "text-[#9CA3AF]"
                    }`}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 flex items-center gap-4 px-4 lg:px-8 border-b border-white/5 bg-[#0A0E1A]/80 backdrop-blur">
          <button
            onClick={() => setSidebarOpen(true)}
            className="cursor-pointer lg:hidden p-2 rounded-lg hover:bg-white/5 transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1 className="text-lg font-semibold tracking-tight">
            Administrador de Productos
          </h1>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-8">
          <Suspense
            fallback={
              <div className="space-y-4">
                {/* Skeleton para escritorio */}
                <div className="hidden md:block bg-[#1B2235] border border-white/5 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="p-4" />
                        <th className="p-4" />
                        <th className="p-4" />
                        <th className="p-4" />
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <ProductSkeleton key={i} />
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Skeleton para móvil */}
                <div className="md:hidden space-y-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <ProductSkeleton key={i} variant="card" />
                  ))}
                </div>
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};
