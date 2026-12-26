import { Link } from "react-router-dom";

const AuthLayout = ({ eyebrow, title, description, children }) => (
  <section className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:min-h-[560px] lg:grid-cols-[0.9fr_1.1fr]">
    <aside className="relative isolate flex flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white sm:p-12">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/25 via-slate-950 to-slate-950" />
      <Link to="/" className="text-2xl font-black tracking-tight" aria-label="Easybuy home">
        easy<span className="text-emerald-400">buy</span>
      </Link>
      <div className="my-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">
          Easybuy sports
        </p>
        <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
          Gear up.
          <br />
          Play your game.
        </h2>
        <p className="mt-5 max-w-sm leading-7 text-slate-300">
          Find game-ready gear for cricket, football, court sports, and training.
        </p>
      </div>
      <p className="text-sm text-slate-400">
        For practice, match day, and every play in between.
      </p>
    </aside>

    <div className="flex items-center px-6 py-10 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 leading-6 text-slate-600">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  </section>
);

export default AuthLayout;
