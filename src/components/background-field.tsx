export function BackgroundField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(235,48,86,0.34),transparent_32%),radial-gradient(circle_at_78%_8%,rgba(255,146,66,0.2),transparent_28%),linear-gradient(135deg,#26020f_0%,#730a22_46%,#21021b_100%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="scanline absolute inset-0 opacity-40" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(8,0,8,0.36)_75%,rgba(8,0,8,0.76)_100%)]" />
    </div>
  );
}
