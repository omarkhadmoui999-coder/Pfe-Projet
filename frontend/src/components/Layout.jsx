import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />

      <div className="ml-20 w-full p-10">
        {children}
      </div>
    </div>
  );
}
