import * as React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  icon?: React.ReactNode;
  badge?: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  icon,
  badge,
}: PageHeaderProps) {
  // Update document title and meta description dynamically for SPA navigation
  React.useEffect(() => {
    document.title = `${title} | IGRAPH`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [title, description]);

  return (
    <div className="mb-10 border-b border-border pb-8">
      {/* Breadcrumb Navigation - Requirement 5 */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        {breadcrumbs.map((item, index) => (
          <React.Fragment key={index}>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-border" />
            {item.to && index < breadcrumbs.length - 1 ? (
              <Link to={item.to} className="hover:text-primary transition-colors font-medium">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-foreground truncate max-w-[220px] sm:max-w-none" aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Page Title & Description Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          {icon && (
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-card bg-primary/10 text-primary shadow-sm">
              {icon}
            </div>
          )}
          <div>
            {badge && (
              <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {badge}
              </span>
            )}
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
            <p className="mt-3 text-base text-muted max-w-3xl leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
