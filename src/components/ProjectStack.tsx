export default function ProjectStack({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Tech stack" className="my-4 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md bg-white/[0.07] px-2 py-1 text-xs font-medium text-bone/80">{tag}</li>
      ))}
    </ul>
  );
}
