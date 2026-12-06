import { Link } from "react-router";
import Logo from "../custom_ui/Logo";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { BsFacebook, BsInstagram, BsTwitter } from "react-icons/bs";

const socialIcons = [BsInstagram, BsFacebook, BsTwitter]

export default function Footer() {
  return (
    <div className="mt-10">
      <div className="flex flex-col md:flex-row justify-between gap-10 bg-zinc-900 p-5 md:p-10 text-zinc-300">
        <div className="w-full max-w-sm">
          <Logo className="!from-zinc-100" />
          <p className="text-[15px] my-3">
            Learn anywhere, at your pace.
            Utkarsh helps you reach your goal.
          </p>
          <div className="flex gap-3 items-cener">
            {socialIcons.map((SocialIcon, index) => (
              <div key={index} className="bg-zinc-300 text-indigo-600 p-2 rounded hover:bg-indigo-600 hover:text-white transition-colors">
                <SocialIcon size={20} />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3">
          <h1 className="text-zinc-100 uppercase tracking-wider font-medium mb-3">Company</h1>
          <ul>
            <li className="hover:text-indigo-600 transition-colors mb-2"><Link to="/">Home</Link></li>
            <li className="hover:text-indigo-600 transition-colors mb-2"><Link to="/courses">Explore</Link></li>
            <li className="hover:text-indigo-600 transition-colors text-nowrap"><Link to="#">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="pt-3 w-full max-w-sm">
          <h1 className="text-zinc-100 uppercase tracking-wider font-medium mb-3">Subscribe to our newsletter</h1>
          <p className="text-[15px] mb-3">The latest news, articles, and resources, sent to your inbox weekly.</p>
          <div className="flex gap-5">
            <Input className="placeholder:text-zinc-300" placeholder="Enter your email" />
            <Button size="sm" className="btn">Subscribe</Button>
          </div>
        </div>
      </div>

      <div className="bg-zinc-800 p-5 text-zinc-300 text-sm text-center">
        Copyright  &copy; 2026 Utkarsh. All Right Reserved.
      </div>
    </div>
  )
}
