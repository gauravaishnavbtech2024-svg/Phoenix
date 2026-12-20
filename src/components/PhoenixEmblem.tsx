/**
 * Static centered Phoenix watermark rendered behind all pages of the website at 30% opacity,
 * with softened outer borders and a subtle white glow.
 */
export default function PhoenixEmblem() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-[55%] z-[1] w-[min(94vw,520px)] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:w-[min(80vw,640px)] lg:w-[min(60vw,740px)] xl:w-[780px]"
    >
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-6 -z-10 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.14) 0%, rgba(229, 22, 36, 0.24) 34%, rgba(30, 79, 168, 0.28) 58%, transparent 78%)',
          }}
        />
        <img
          src="/phoenix-emblem.png"
          alt=""
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 86% at 50% 50%, black 66%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 84% 86% at 50% 50%, black 66%, transparent 100%)',
          }}
          className="h-auto w-full select-none object-contain blur-[0.45px] drop-shadow-[0_0_16px_rgba(255,255,255,0.34)] drop-shadow-[0_0_34px_rgba(255,255,255,0.16)]"
        />
      </div>
    </div>
  )
}
