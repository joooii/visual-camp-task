const paths = {
  appStore: (
    <g>
      <rect x="1" y="1" width="22" height="22" rx="5" fill="#0874d1" stroke="none" />
      <path d="m10.5 5.2 1.3 2.2m1.6-2.2-6 10.4m-1 1.9-.8 1.4m-1-4.2h9.2m-.6-4.3 4.9 8.5m-1.3-4.2h2.5" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
    </g>
  ),
  googlePlay: (
    <g stroke="none">
      <path fill="#4285f4" d="M3 2.4v19.2L13 12z" />
      <path fill="#34a853" d="m3 2.4 12.5 6.9L13 12z" />
      <path fill="#fbbc04" d="m15.5 9.3 4.2 2.3q.7.4 0 .8l-4.2 2.4L13 12z" />
      <path fill="#ea4335" d="M3 21.6 13 12l2.5 2.8z" />
    </g>
  ),
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M5 19 19 5M7 5h12v12" />,
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  repeat: (
    <>
      <path d="m3 4 0 6h6M4 10a8 8 0 1 1 0 6" />
    </>
  ),
  book: (
    <>
      <path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2V4Zm9 2v14" />
    </>
  ),
  chart: (
    <>
      <path d="M3 20h18M6 15v-4m6 4V4m6 11V8" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
};
export type IconName = keyof typeof paths;
interface IconProps {
  name: IconName;
  size?: number;
}
export function Icon({ name, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
