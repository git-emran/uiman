import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/components/ui/avatar"

const AVATAR_SVG_1 =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect width="80" height="80" fill="url(#g1)"/><circle cx="40" cy="31" r="13" fill="#fff" fill-opacity="0.9"/><path d="M18 70c2-13 11-20 22-20s20 7 22 20" fill="#fff" fill-opacity="0.9"/></svg>`
  )

const AVATAR_SVG_2 =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ef4444"/></linearGradient></defs><rect width="80" height="80" fill="url(#g2)"/><circle cx="40" cy="31" r="13" fill="#fff" fill-opacity="0.9"/><path d="M18 70c2-13 11-20 22-20s20 7 22 20" fill="#fff" fill-opacity="0.9"/></svg>`
  )

export function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-8 p-4">
      {/* Sizes & Status Badges */}
      <div className="flex flex-wrap items-center gap-5">
        <Avatar size="sm">
          <AvatarImage src={AVATAR_SVG_1} alt="Alex" />
          <AvatarFallback>AX</AvatarFallback>
          <AvatarBadge status="online" size="sm" />
        </Avatar>

        <Avatar size="default">
          <AvatarImage src={AVATAR_SVG_2} alt="Maya" />
          <AvatarFallback>MY</AvatarFallback>
          <AvatarBadge status="away" />
        </Avatar>

        <Avatar size="lg">
          <AvatarFallback className="bg-primary/10 text-primary">
            JD
          </AvatarFallback>
          <AvatarBadge status="busy" size="lg" />
        </Avatar>

        <Avatar size="xl">
          <AvatarFallback className="bg-secondary text-secondary-foreground font-semibold">
            EH
          </AvatarFallback>
          <AvatarBadge status="offline" size="lg" />
        </Avatar>
      </div>

      {/* Overlapping Avatar Group */}
      <div className="flex flex-col items-center gap-2">
        <AvatarGroup>
          <Avatar>
            <AvatarImage src={AVATAR_SVG_1} alt="Member 1" />
            <AvatarFallback>M1</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={AVATAR_SVG_2} alt="Member 2" />
            <AvatarFallback>M2</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
              SR
            </AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              KL
            </AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
        <span className="text-xs text-muted-foreground">
          8 team members active
        </span>
      </div>
    </div>
  )
}
