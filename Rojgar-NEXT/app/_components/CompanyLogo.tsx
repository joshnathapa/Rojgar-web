import { assetUrl } from "@/lib/asset-url";

export default function CompanyLogo({
    logoUrl,
    name,
    className = "h-11 w-11 rounded-xl text-sm",
    accentClassName = "bg-canvas-strong text-brand",
}: {
    logoUrl?: string | null;
    name?: string;
    className?: string;
    accentClassName?: string;
}) {
    const url = assetUrl(logoUrl);

    if (url) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={url}
                alt={`${name || "Company"} logo`}
                className={`shrink-0 object-cover ${className}`}
            />
        );
    }

    return (
        <span
            className={`flex shrink-0 items-center justify-center font-bold ${className} ${accentClassName}`}
        >
            {name?.charAt(0) || "?"}
        </span>
    );
}
