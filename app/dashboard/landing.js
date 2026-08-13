export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen flex flex-col justify-center align-center text-center bg-gray-100">
      {children}
    </div>
  );
}