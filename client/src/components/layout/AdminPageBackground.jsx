function AdminPageBackground({ children }) {
  return (
    <div
      className="relative isolate min-h-screen bg-fixed bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/background.jpeg')" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#102B46]/75 backdrop-blur-sm"
      />
      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  );
}

export default AdminPageBackground;
