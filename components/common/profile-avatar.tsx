import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { EnrichedProfile } from "@/types/portfolio"

interface ProfileAvatarProps {
  profile: EnrichedProfile
  className?: string
  fallbackClassName?: string
}

function ProfileAvatar({
  profile,
  className,
  fallbackClassName,
}: ProfileAvatarProps) {
  const initials = profile.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <Avatar className={cn("border-2 border-primary/30 glow-purple", className)}>
      {profile.displayAvatar ? (
        <AvatarImage src={profile.displayAvatar} alt={profile.displayName} />
      ) : null}
      <AvatarFallback
        className={cn(
          "bg-primary/10 text-2xl font-bold text-primary",
          fallbackClassName
        )}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

export { ProfileAvatar }
