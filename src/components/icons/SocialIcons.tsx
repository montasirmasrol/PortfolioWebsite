import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function HackerRankIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.28 24 12 24s-9.75-4.886-10.395-6C1.162 16.886 1.162 7.115 1.605 6 2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.279.042-.402.115l-2.908 1.74V8.861l3.69-2.201a.545.545 0 01.27-.471.55.55 0 01.543-.022.538.538 0 01.385.524v10.316a.539.539 0 01-.385.523.545.545 0 01-.543-.021.544.544 0 01-.27-.471V9.654l-2.908 1.74a.544.544 0 01-.402.114.533.533 0 01-.468-.312.537.537 0 01.108-.583l3.784-3.861a.551.551 0 01.778-.016.538.538 0 01.108.583.532.532 0 01-.468.311z" />
    </svg>
  );
}

export function LeetCodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.368 5.368 0 00-.125.513 5.527 5.527 0 00.69 4.118 5.712 5.712 0 001.23 1.805l.011.01.01.011a5.662 5.662 0 001.805 1.23 5.527 5.527 0 004.118.69 5.368 5.368 0 00.513-.125 5.266 5.266 0 002.104-1.209l4.126-3.854 5.788-5.406a1.374 1.374 0 00.438-.961A1.374 1.374 0 0019.63 3.89l-5.788 5.406-4.126 3.854a2.716 2.716 0 01-1.088.52 2.716 2.716 0 01-2.104-.125 2.716 2.716 0 01-1.088-1.088 2.716 2.716 0 01-.125-2.104 2.716 2.716 0 01.52-1.088l3.854-4.126L10.11 1.374A1.374 1.374 0 008.37 0h5.113z" />
    </svg>
  );
}

export function CodeforcesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.5 7.5C3 10.96 3 14.04 4.5 17.5L7 13.73V7.5H4.5zM12 4L7.5 7.5H12V4zm5.5 3.5H12v6.23L16.5 17.5C18 14.04 18 10.96 16.5 7.5zM12 20l4.5-3.5H12V20z" />
    </svg>
  );
}

export function GmailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

const iconMap = {
  Gmail: GmailIcon,
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  HackerRank: HackerRankIcon,
  LeetCode: LeetCodeIcon,
  Codeforces: CodeforcesIcon,
} as const;

export type SocialPlatform = keyof typeof iconMap;

export function SocialIcon({
  platform,
  ...props
}: IconProps & { platform: SocialPlatform }) {
  const Icon = iconMap[platform];
  return <Icon {...props} />;
}
