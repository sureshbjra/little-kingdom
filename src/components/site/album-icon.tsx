import { Baby, BookOpen, Flag, Flower2, GraduationCap, HeartHandshake, Megaphone, Palette, Sparkles, Star, Stethoscope, Sun, TreePine, Trophy } from "lucide-react";

// A picture for each kind of event, used when an album has no cover photo.
export function albumLook(title: string) {
  const t = title.toLowerCase();
  if (t.includes("christmas")) return { Icon: TreePine, bg: "bg-brand-sage", fg: "text-brand-mint" };
  if (t.includes("sports")) return { Icon: Trophy, bg: "bg-brand-cream", fg: "text-brand-amber" };
  if (t.includes("literary")) return { Icon: BookOpen, bg: "bg-brand-sky", fg: "text-brand-blue" };
  if (t.includes("independ")) return { Icon: Flag, bg: "bg-brand-blush", fg: "text-brand-coral" };
  if (t.includes("onam")) return { Icon: Flower2, bg: "bg-brand-cream", fg: "text-brand-coral" };
  if (t.includes("educat")) return { Icon: GraduationCap, bg: "bg-brand-sky", fg: "text-brand-blue" };
  if (t.includes("teacher")) return { Icon: HeartHandshake, bg: "bg-brand-blush", fg: "text-brand-rose" };
  if (t.includes("annual") || t.includes("school day") || t.includes("farewell")) return { Icon: Star, bg: "bg-brand-cream", fg: "text-brand-amber" };
  if (t.includes("pongal")) return { Icon: Sun, bg: "bg-brand-cream", fg: "text-brand-amber" };
  if (t.includes("diwali") || t.includes("deepavali") || t.includes("poster")) return { Icon: Palette, bg: "bg-brand-blush", fg: "text-brand-rose" };
  if (t.includes("medical")) return { Icon: Stethoscope, bg: "bg-brand-sage", fg: "text-brand-mint" };
  if (t.includes("children")) return { Icon: Baby, bg: "bg-brand-sky", fg: "text-brand-blue" };
  if (t.includes("update")) return { Icon: Megaphone, bg: "bg-brand-sky", fg: "text-brand-blue" };
  return { Icon: Sparkles, bg: "bg-brand-cream", fg: "text-brand-amber" };
}
