import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { Trophy } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function BeyondCodeSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DATA.beyondCode.map((item, index) => (
          <BlurFade
            key={item.title}
            delay={BLUR_FADE_DELAY * 15 + index * 0.05}
          >
            <div className="border bg-background border-border/70 rounded-xl p-4 flex flex-col gap-2 h-full">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-muted text-foreground/80 shrink-0">
                  <Trophy className="size-4" />
                </div>
                <h3 className="font-medium text-sm text-foreground">{item.title}</h3>
              </div>
              <div className="text-xs font-medium text-primary">
                {item.achievement}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
