export default function Hero() {
  return (
    <header id="top" className="hero">
      <div>
        <span className="open">
          <i></i>Looking for a data role in the UAE
        </span>
        <h1>Hi, I'm Asna. I turn messy data into clear answers.</h1>
        <p>
          Data analyst who brings scattered data together, models it, and builds the dashboards and reports people use.
        </p>
        <div className="go">
          <a className="b m" href="#projects">View projects</a>
          <a className="b" href="#contact">Get in touch</a>
        </div>
      </div>

      <svg viewBox="0 0 440 400" role="img" aria-label="Illustration of a chart on a screen beside a potted plant">
        <defs>
          <linearGradient id="a" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#e6ecdc" />
            <stop offset="1" stopColor="#c9d6bb" />
          </linearGradient>
          <clipPath id="c">
            <path d="M40 400V200a180 180 0 0 1 360 0v200z" />
          </clipPath>
        </defs>
        <g clipPath="url(#c)">
          <path fill="url(#a)" d="M0 0h440v400H0z" />
          <circle cx="305" cy="112" r="52" fill="#f8e7a8" />
          <path d="M0 262Q90 205 190 246T440 214V400H0z" fill="#b7c7a8" />
          <path d="M0 344h440v56H0z" fill="#8fa381" />
        </g>
        <path d="M172 320h56v26h-56z" fill="#c9cfbd" />
        <path d="M144 340h112a6 6 0 0 1 6 6v4H138v-4a6 6 0 0 1 6-6z" fill="#fdfdf9" />
        <rect x="78" y="152" width="244" height="172" rx="14" fill="#4a5f46" />
        <rect x="87" y="161" width="226" height="154" rx="7" fill="#fdfdf9" />
        <g fill="#a8b999">
          <rect x="106" y="262" width="20" height="36" rx="4" />
          <rect x="134" y="244" width="20" height="54" rx="4" />
          <rect x="162" y="252" width="20" height="46" rx="4" />
        </g>
        <rect x="190" y="222" width="20" height="76" rx="4" fill="#eebfa3" />
        <path
          d="M106 224l38-20 34 10 44-30"
          fill="none"
          stroke="#4a5f46"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="222" cy="184" r="6" fill="#f8e7a8" stroke="#4a5f46" strokeWidth="3" />
        <circle cx="266" cy="256" r="25" fill="none" stroke="#dde5d2" strokeWidth="14" />
        <circle
          cx="266"
          cy="256"
          r="25"
          fill="none"
          stroke="#f3d77c"
          strokeWidth="14"
          strokeDasharray="60 158"
          transform="rotate(-90 266 256)"
        />
        <rect x="246" y="184" width="48" height="8" rx="4" fill="#dde5d2" />
        <rect x="246" y="199" width="32" height="8" rx="4" fill="#dde5d2" />
        <g fill="#5f7a58">
          <path d="M362 300C352 256 360 222 372 200C386 232 382 268 370 300z" />
          <path d="M362 302C346 278 330 264 314 260C318 286 338 302 358 308z" fill="#748f6b" />
          <path d="M370 302C380 272 398 254 416 248C416 276 396 300 376 308z" fill="#748f6b" />
        </g>
        <path d="M336 298h62l-9 46a8 8 0 0 1-8 6h-28a8 8 0 0 1-8-6z" fill="#eebfa3" />
        <path d="M332 292h70v14h-70z" fill="#e2a988" />
      </svg>
    </header>
  )
}
