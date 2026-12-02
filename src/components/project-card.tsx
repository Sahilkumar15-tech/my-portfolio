/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-40 sm:h-48 bg-muted/60 flex items-center justify-center text-xs text-muted-foreground/60 select-none">Project preview</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-40 sm:h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon?: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  const hasValidHref = href && href.trim() !== "" && href !== "#";

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200 bg-card",
        className
      )}
    >
      <div className="relative shrink-0">
        {hasValidHref ? (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`View ${title}`}
          >
            {video ? (
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-40 sm:h-48 object-cover"
              />
            ) : image ? (
              <ProjectImage src={image} alt={title} />
            ) : (
              <div className="w-full h-40 sm:h-48 bg-muted/60 flex items-center justify-center text-xs text-muted-foreground/60 select-none">
                Project preview
              </div>
            )}
          </Link>
        ) : (
          <div>
            {video ? (
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-40 sm:h-48 object-cover"
              />
            ) : image ? (
              <ProjectImage src={image} alt={title} />
            ) : (
              <div className="w-full h-40 sm:h-48 bg-muted/60 flex items-center justify-center text-xs text-muted-foreground/60 select-none">
                Project preview
              </div>
            )}
          </div>
        )}
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((item, idx) => (
              <Link
                href={item.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground hover:opacity-90"
                  variant="default"
                >
                  {item.icon}
                  {item.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-base leading-tight tracking-tight">
              {hasValidHref ? (
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                >
                  {title}
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </Link>
              ) : (
                <span>{title}</span>
              )}
            </h3>
            <time className="text-[11px] tabular-nums text-muted-foreground shrink-0 mt-0.5">
              {dates}
            </time>
          </div>
          <div className="text-xs text-muted-foreground leading-relaxed">
            <Markdown>{description}</Markdown>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mt-auto pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
