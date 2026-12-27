// 부모가 넘겨주는 props의 모양
type BadgeProps = {
  badges: string[];
};

export default function Badges({ badges }: BadgeProps) {
  // 배지가 없으면 아무것도 그리지 않는다
  if (badges.length === 0) return;

  return (
    <div className="flex flex-wrap gap-1.5">
      {/* 배지 이름마다 하나씩 그린다 */}
      {badges.map((badge) => (
        <span key={badge} className="badge">
          {badge}
        </span>
      ))}
    </div>
  );
}
