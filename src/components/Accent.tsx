/** Sets the last word of a heading in the italic accent face. */
export default function Accent({ children }: { children: string }) {
  const cut = children.lastIndexOf(' ');
  if (cut < 0) return <>{children}</>;
  return (
    <>
      {children.slice(0, cut)}{' '}
      <em className="font-serif text-[1.15em] font-normal tracking-normal text-brand-orange">
        {children.slice(cut + 1)}
      </em>
    </>
  );
}
