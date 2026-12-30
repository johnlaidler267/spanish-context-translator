import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

/** Terracotta arrow in the sidebar icons' pen line. Filled shapes, not strokes (generator: back-arrows/kit/arrows.js in the project files). */
export function BackArrow() {
  return (
    <svg viewBox="0 0 58 32" className="back-arrow" aria-hidden>
      <path d="M3.1 16.9L6.4 16.5L9.9 16.4L13.7 16.3L17.6 16.4L21.7 16.6L26 16.8L30.4 16.9L35.1 17L39.9 16.9L44.8 16.6L49.9 16L55 15.2L55 14.8L49.8 15.2L44.7 15.3L39.8 15.4L35.1 15.4L30.5 15.3L26 15.2L21.7 15L17.6 14.9L13.7 14.8L9.9 14.9L6.3 15.1L2.9 15.5ZM14.8 4.3L13.8 5.3L12.8 6.3L12 7.4L11.2 8.5L10.3 9.5L9.4 10.5L8.5 11.5L7.4 12.4L6.3 13.2L5.2 14.1L4 14.9L2.7 15.6L3.3 16.8L4.7 16.1L6 15.3L7.2 14.5L8.4 13.6L9.6 12.7L10.7 11.8L11.7 10.7L12.7 9.7L13.6 8.5L14.3 7.3L14.8 5.9L15.2 4.5ZM2.7 17.1L4 17.6L5.3 18.2L6.5 18.9L7.6 19.7L8.7 20.5L9.8 21.4L10.8 22.3L11.7 23.3L12.6 24.4L13.5 25.5L14.6 26.5L15.7 27.6L16.3 27.2L15.8 25.7L15.3 24.2L14.4 22.9L13.4 21.8L12.3 20.7L11.2 19.7L10 18.8L8.8 17.9L7.5 17.2L6.1 16.5L4.7 15.9L3.3 15.3Z" />
    </svg>
  )
}

/** Labelled back link at the top of a page. For a link to the home page use BackToHomeLink, which looks the same. */
export function BackLink({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
  return (
    <Link to={to} className={cn("back-link", className)}>
      <BackArrow />
      <span>{children}</span>
    </Link>
  )
}
