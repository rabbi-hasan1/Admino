"use client";
interface sideBarPropTypes {
  isMenuOpen: boolean;
  onClose: () => void;
}
function SideBar({ onClose }: sideBarPropTypes) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <aside
        onClick={(e) => e.stopPropagation()}
        className="h-full w-[70%] md:w-md bg-white shadow-xl dark:bg-zinc-900"
      >
        <div className="border-b p-5 dark:border-zinc-850">
          <h2 className="text-lg font-semibold">Menu</h2>
        </div>

        <div className="p-5">
          <p className="text-gray-600 dark:text-gray-400">Sidebar Content</p>
        </div>
      </aside>

      <div onClick={onClose} className="flex-1 bg-black/40 backdrop-blur-sm" />
    </div>
  );
}

export default SideBar;
