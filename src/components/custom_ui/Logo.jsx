import { Link } from "react-router";

export default function Logo({ className }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-3xl font-bold">
      <img className="size-9" src="/pixel.png" />
      <span className={`bg-linear-to-l from-zinc-900 to-indigo-500 text-transparent bg-clip-text ${className}`}>
        Utkarsh
      </span>
    </Link>
  )
}
