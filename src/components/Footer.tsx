import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-[#140727] rounded-none border-t-2 border-[#ba1724]">
      <div className="text-[#ffb3ae] font-bold">
        © 2024 ASTROQUEST COMMAND. ALL SYSTEMS OPERATIONAL.
      </div>
      <div className="flex gap-6">
        <Link className="text-[#deb7ff]/60 hover:text-[#00dce5] hover:tracking-widest transition-all font-body text-xs uppercase tracking-[0.15em] active:opacity-80" href="#">
          TERMINAL ACCESS
        </Link>
        <Link className="text-[#deb7ff]/60 hover:text-[#00dce5] hover:tracking-widest transition-all font-body text-xs uppercase tracking-[0.15em] active:opacity-80" href="#">
          PRIVACY LOGS
        </Link>
        <Link className="text-[#deb7ff]/60 hover:text-[#00dce5] hover:tracking-widest transition-all font-body text-xs uppercase tracking-[0.15em] active:opacity-80" href="#">
          COMMS FREQUENCY
        </Link>
      </div>
    </footer>
  );
}
