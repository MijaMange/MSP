import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useState } from "react";

type AnnouncementBarProps = {
  message?: string;
  linkText?: string;
  linkHref?: string;
  dismissible?: boolean;
};

export const AnnouncementBar = ({
  message = "New cybersecurity solutions launching soon",
  linkText = "Learn More",
  linkHref = "/contact",
  dismissible = true,
}: AnnouncementBarProps) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="w-full bg-primary text-primary-foreground py-2.5 px-4 relative">
      <div className="container flex items-center justify-center gap-2 text-sm">
        <span className="font-medium">{message}</span>
        <span className="text-primary-foreground/70">|</span>
        <Link
          to={linkHref}
          className="font-semibold hover:underline underline-offset-4 transition-all"
        >
          {linkText}
        </Link>
        {dismissible && (
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 p-1 hover:bg-primary-foreground/10 rounded transition-colors"
            aria-label="Dismiss announcement"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
