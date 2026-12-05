import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { GitHubIcon } from "@/components/icons"
import { SOCIAL } from "@/features/portfolio/data/social-links"

export function NavItemGitHub() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="relative touch-manipulation border-none"
            variant="ghost"
            size="icon-sm"
            aria-label="GitHub"
            nativeButton={false}
            render={
              <a href={SOCIAL.github.href} target="_blank" rel="noopener">
                <span
                  className="absolute size-12 pointer-fine:hidden"
                  aria-hidden
                />
                <GitHubIcon aria-hidden />
              </a>
            }
          />
        }
      />
      <TooltipContent>GitHub</TooltipContent>
    </Tooltip>
  )
}
