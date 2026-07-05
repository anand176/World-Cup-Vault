const LINKS = ['Trending Now', 'By Tournament', 'All-Time Hits', 'Artists'];

export default function MobileNav({ open }: { open: boolean }) {
  if (!open) return null;

  return (
    <div className="liquid-glass mx-4 mt-2 rounded-2xl p-2 md:hidden">
      {LINKS.map((link) => (
        <a
          key={link}
          href="#"
          className="block rounded-xl px-4 py-3 text-sm text-white/90 hover:bg-white/10"
        >
          {link}
        </a>
      ))}
    </div>
  );
}
