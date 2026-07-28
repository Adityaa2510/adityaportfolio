export const Background = () => {
  return (
    <div className="fixed inset-0 z-[2] bg-transparent overflow-hidden pointer-events-none">
      <div className="absolute inset-0 velocity-grid opacity-20" />
      <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />
    </div>
  );
};
