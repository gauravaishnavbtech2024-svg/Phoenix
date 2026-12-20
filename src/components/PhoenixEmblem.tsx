/**
 * Static centered Phoenix watermark rendered behind all pages of the website at 30% opacity.
 */
export default function PhoenixEmblem() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-1/2 z-[1] w-[min(94vw,520px)] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:w-[min(80vw,640px)] lg:w-[min(60vw,740px)] xl:w-[780px]"
    >
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-6 -z-10 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(229, 22, 36, 0.26) 0%, rgba(30, 79, 168, 0.32) 52%, transparent 76%)',
          }}
        />
        <img
          src="/phoenix-emblem.png"
          alt=""
          className="h-auto w-full select-none object-contain drop-shadow-[0_0_28px_rgba(229,22,36,0.22)] drop-shadow-[0_0_52px_rgba(77,142,255,0.2)]"
        />
      </div>
    </div>
  )
}
