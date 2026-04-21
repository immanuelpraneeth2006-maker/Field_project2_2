export function VignanLogo(props: React.ComponentProps<'svg'>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <title>Vignan University Logo</title>
            <path d="M4 4h16v16H4z" fill="currentColor" opacity="0.1" />
            <path d="M9 9l3 3 3-3" />
            <path d="M12 12v6" />
            <path d="M4 4l5 5" />
            <path d="M20 4l-5 5" />
        </svg>
    )
}
