interface NavbarScallopProps {
  className?: string;
}

export default function NavbarScallop({ className }: NavbarScallopProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="1516"
      height="39"
      viewBox="0 0 1516 39"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="navbar-scallop-pattern"
          width="36.084"
          height="39"
          patternUnits="userSpaceOnUse"
        >
          <ellipse
            cx="18.0427"
            cy="19.0266"
            rx="18.0427"
            ry="17.5637"
            fill="currentColor"
            stroke="#FFFDE8"
            strokeWidth="2.92728"
          />
        </pattern>
      </defs>
      <rect width="1516" height="39" fill="url(#navbar-scallop-pattern)" />
    </svg>
  );
}
