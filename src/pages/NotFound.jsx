import { Button } from "@/components/ui/button";
import { TiArrowLeftOutline } from "react-icons/ti";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="relative bg-[url('/404.png')] bg-contain bg-center bg-no-repeat h-screen">
        <Link className="fixed top-5 left-5" to="/">
          <Button size="icon-lg"><TiArrowLeftOutline className="size-5.5" /></Button>
        </Link>
    </div>
  )
}
