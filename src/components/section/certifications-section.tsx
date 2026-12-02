import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { Award, CheckCircle2 } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function CertificationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-col gap-4">
        {DATA.certifications.map((cert, index) => (
          <BlurFade
            key={cert.title}
            delay={BLUR_FADE_DELAY * 13 + index * 0.05}
          >
            <div className="border bg-background border-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="p-2 border rounded-lg bg-muted text-primary shrink-0 mt-0.5">
                  <Award className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="font-semibold text-sm sm:text-base flex items-center gap-1.5">
                    {cert.title}
                    <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {cert.issuer} • {cert.description}
                  </div>
                </div>
              </div>
              <div className="text-xs tabular-nums text-muted-foreground sm:text-right shrink-0">
                {cert.dates}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
