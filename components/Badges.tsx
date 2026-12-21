type BadgeProps = {
  badges: string[];
};

export default function Badges({ badges }: BadgeProps) {
  if (badges.length === 0) return;

  return (
    <div>
      {badges.map((badge) => (
        <span key={badge}>[{badge}]</span>
      ))}
    </div>
  );
}
