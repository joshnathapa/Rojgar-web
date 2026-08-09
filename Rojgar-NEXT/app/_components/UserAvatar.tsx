import { assetUrl } from "@/lib/asset-url";

export default function UserAvatar({
    imageUrl,
    name,
    className = "h-10 w-10 rounded-full text-sm",
    accentClassName = "bg-canvas-strong text-brand",
}: {
    imageUrl?: string | null;
    name?: string;
    className?: string;
    accentClassName?: string;
}) {
    const url = assetUrl(imageUrl);

    if (url) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={url}
                alt={name ? `${name}'s photo` : "Profile photo"}
                className={`shrink-0 object-cover ${className}`}
            />
        );
    }

    return (
        <span
            className={`flex shrink-0 items-center justify-center font-semibold ${className} ${accentClassName}`}
        >
            {name?.charAt(0)?.toUpperCase() || "U"}
        </span>
    );
}
