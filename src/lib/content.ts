// Montessori topics follow the sections on lkms.in. Short wording is ours;
// the school can replace it with its own text.
export const montessori = [
  { title: "Purpose of this education", text: "To help each child grow into a confident, independent learner who enjoys learning.", icon: "Sprout" },
  { title: "How the children learn", text: "With their hands, using special Montessori materials, at their own speed.", icon: "Hand" },
  { title: "Effect of this method", text: "Better focus, self-discipline, kindness and a real love of learning.", icon: "Sparkles" },
  { title: "Sensitive periods", text: "Teachers watch for the moments when a child is most ready to learn a skill.", icon: "Clock" },
  { title: "At what ages", text: "[Age groups for each class, from the school]", icon: "Baby" },
  { title: "How does this differ", text: "Children explore and discover, instead of only listening and copying.", icon: "Shuffle" },
] as const;

export const events = [
  { title: "Educational Day", date: "[DATE]", text: "[A short note about the Educational Day celebration]" },
  { title: "Literary Association", date: "[DATE]", text: "[A short note about the Literary Association programme]" },
  { title: "[Next event]", date: "[DATE]", text: "[A short note about the event]" },
  { title: "[Notice for parents]", date: "[DATE]", text: "[Notice board message from the school office]" },
];

export const gallery = [
  { label: "Educational Day", tone: "bg-blue-100 text-blue-900", tag: "Events" },
  { label: "Literary Association", tone: "bg-amber-100 text-amber-900", tag: "Events" },
  { label: "Classroom", tone: "bg-green-100 text-green-900", tag: "Learning" },
  { label: "Montessori materials", tone: "bg-indigo-100 text-indigo-900", tag: "Learning" },
  { label: "Play time", tone: "bg-pink-100 text-pink-900", tag: "Play" },
  { label: "Celebration", tone: "bg-violet-100 text-violet-900", tag: "Events" },
  { label: "Campus", tone: "bg-orange-100 text-orange-900", tag: "Campus" },
  { label: "Annual day", tone: "bg-sky-100 text-sky-900", tag: "Events" },
  { label: "Outdoor play", tone: "bg-lime-100 text-lime-900", tag: "Play" },
];

export const parents = [
  { quote: "[A real parent's words, with their permission]", name: "[Parent name]", child: "[class]" },
  { quote: "[A real parent's words, with their permission]", name: "[Parent name]", child: "[class]" },
  { quote: "[A real parent's words, with their permission]", name: "[Parent name]", child: "[class]" },
];
