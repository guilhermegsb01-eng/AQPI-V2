import { Badge } from "@/components/ui/badge";
import { categoryMap, type Category } from "@/lib/categories";

export function CategoryBadge({ category, className }: { category: Category | string, className?: string }) {
  const data = categoryMap[category as Category] || categoryMap['ficcao'];
  return (
    <Badge className={`${data.colorClass} ${className} font-medium tracking-wide border-0`}>
      {data.label}
    </Badge>
  );
}
