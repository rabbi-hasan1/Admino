import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div className="hidden md:flex flex-1 justify-center px-6">
      <div className="relative w-full max-w-lg">
        <div className=" absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground  border p-1.5 rounded-full">
          <Search size={18} className="" />
        </div>

        <input
          type="text"
          placeholder="Search "
          className="
        w-full
        h-11
        rounded-xl
        border
        border-gray-200
        dark:border-gray-700
        bg-white
        dark:bg-gray-800
        px-5
        pr-4
        text-sm
        transition-all
        duration-200
        placeholder:text-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500/30
        focus:border-blue-500
      "
        />
      </div>
    </div>
  );
}

export default SearchBar;
