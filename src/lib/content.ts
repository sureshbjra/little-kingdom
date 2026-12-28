// All text, photos, time tables and albums below are taken from the school's
// current website, lkms.in (read Dec 2026). Photos load from lkms.in itself.
export const lk = (path: string) => `https://lkms.in/wp-content/uploads/${path}`;
export const lkPage = (path: string) => `https://lkms.in${path}`;

export const logo = lk("2024/05/cropped-lkms-270x270.png");

export const heroPhoto = {
  small: lk("2025/06/JES_6232-1024x683.jpg"),
  large: lk("2025/06/JES_6232-scaled.jpg"),
  alt: "Little Kingdom students performing a Bharatanatyam dance on stage",
};

export const slides = [
  { src: lk("2026/01/2-1024x576.jpeg"), alt: "Little Kingdom students at a school programme" },
  { src: lk("2026/01/5-1024x576.jpeg"), alt: "Children performing on stage" },
  { src: lk("2025/09/JES_3441-1024x683.jpg"), alt: "Students at school" },
  { src: lk("2025/09/1-1024x683.jpg"), alt: "School celebration" },
  { src: lk("2025/09/8-1024x683.jpg"), alt: "Children in a school event" },
  { src: lk("2025/09/3-1-1024x683.jpg"), alt: "Students with their teachers" },
  { src: lk("2025/09/2-2-1024x683.jpg"), alt: "A school function" },
  { src: lk("2025/06/JES_6232-1024x683.jpg"), alt: "Children at Little Kingdom" },
  { src: lk("2025/06/JES_6584-1024x683.jpg"), alt: "Little Kingdom classroom moment" },
  { src: lk("2025/10/Literary-Association-1024x576.jpeg"), alt: "Literary Association programme" },
];

export type MontessoriTopic = {
  title: string;
  icon: "Sprout" | "Hand" | "Sparkles" | "Clock" | "Baby" | "Shuffle";
  image: string;
  summary: string;
  paragraphs: string[];
  list?: string[];
  closing?: string;
};

export const montessori: MontessoriTopic[] = [
  {
    title: "Purpose of this education",
    icon: "Sprout",
    image: lk("2014/10/purpose.jpg"),
    summary: "The goal is not to fill the child with facts, but to cultivate his own natural desire to learn.",
    paragraphs: [
      "Dr. Maria Montessori believed that no human being is educated by another person. He must do it himself or it will never be done. A truly educated individual continues learning long after the hours and years he spends in classroom because he is motivated from within by natural curiosity and love for knowledge. Dr. Montessori felt therefore, that the goal of early childhood education should not be to fill the child with facts from a pre-selected course of studies, but rather to cultivate his own natural desire to learn.",
      "In the Montessori classroom this objective is approached in two ways. First, by allowing each child to experience the excitement of learning by his own choice rather than by being forced and Second, by helping him to perfect all his natural tools for learning so that his ability will be maximum in future learning situations. The Montessori materials have this dual long-range purpose in addition to their immediate purpose of giving specific information to the child.",
    ],
  },
  {
    title: "How the children learn",
    icon: "Hand",
    image: lk("2014/10/children-learn.jpg"),
    summary: "The young mind is like a sponge, and the hand is the chief teacher of the child.",
    paragraphs: [
      "The use of the materials is based on the child's unique aptitude for learning which Dr. Montessori identified as the 'absorbent mind'. In her writings she frequently compared the young mind to a sponge. It literally absorbs information from the environment. The process is particularly evident in the way two year-old learns his/her native language without formal instruction and without the conscious, tedious effort which an adult must make to master a foreign tongue. Acquiring information in this way is a natural and delightful activity for the young child who employs all his/her senses to investigate all his/her interesting surroundings.",
      "Since the child retains this ability to learn by absorbing until he/she is almost seven years old. Dr. Montessori reasoned that child's experiences could be enriched by a class room where he/she could handle the materials which would demonstrate basic educational information to him/her. Over sixty years of experience have proved her theory that the young child can learn to read, write and to calculate in the same natural way that he/she learns to talk and walk. In the Montessori classroom the equipment invites him/her to do this at his/her own periods of interest and readiness.",
      "Dr. Montessori always emphasized that the hand is chief teacher of the child. In order to learn there must be concentration and the best way a child can concentrate is by fixing his/her attention on some task he/she is performing with his/her hands. All the equipment in a Montessori classroom allows the child to reinforce his/her causal impressions by inviting him/her to use his/her hands for learning.",
    ],
  },
  {
    title: "Effect of this method",
    icon: "Sparkles",
    image: lk("2012/03/montessori6.jpg"),
    summary: "Individual activity, self sufficiency and a social environment of cooperation and care.",
    paragraphs: [
      "This method enables the child to get total knowledge which means doing things with zero mistakes and perfection in doing all activities. It is found that between the age of 3 and 6 the child has a natural interest and capacity to master writing and reading, provided he is given the help corresponds to his needs. The special apparatus is used to bring these arts within the reach of the child and the psychological presentation stimulates the young children to acquire them so easily and enthusiastically.",
      "The system provides encouragement and training in individual activity, personal training self sufficiency and also provides social environment which requires cooperation, active regard for one another, help spontaneously given to younger companions and asked of and received from older ones deepens and develops the social sense. The inferiority feeling whether based on results in class-work or on social differences has no place, because in this environment it is the work more than the result of the work counts and gives satisfaction.",
    ],
  },
  {
    title: "Sensitive Periods",
    icon: "Clock",
    image: lk("2014/10/October12005-MommyandMeMontessori-closepin.jpg"),
    summary: "Periods of intense fascination for learning a skill, such as counting, reading or putting things in order.",
    paragraphs: [
      "Another observation of Dr. Montessori which has been reinforced by modern research is the importance of sensitive periods for early learning. These are periods for intensive fascination for learning a particular characteristic or skill, such as going up or down steps, putting things in order, counting or reading. It is easier for the child to learn a particular skill during the corresponding sensitive period than any other time in his life. The Montessori classroom takes advantage of this fact by allowing the child freedom to select individual activities which correspond to his/her own periods of interest.",
    ],
  },
  {
    title: "At what ages",
    icon: "Baby",
    image: lk("2012/03/DSC_0016.jpg"),
    summary: "A child can usually enter a Montessori classroom between ages of two and one half and four.",
    paragraphs: [
      "Although the entrance age varies in individual schools, a child can usually enter a Montessori classroom between ages of two and one half and four, depending on when he can be happy and comfortable in a classroom situation. He will begin with simplest exercise based on activities which all children enjoy. The equipment which he uses at three and four will help him to develop concentration, co-ordination and working habits necessary for the more advanced exercises he will perform at five and six. The entire program of learning is purposely structured. Therefore, optimum result cannot be expected either for a child who misses the early years of cycle, or for one who is withdrawn before he finishes the basic material described here.",
    ],
  },
  {
    title: "How does this differ",
    icon: "Shuffle",
    image: lk("2012/03/DSC_0015.jpg"),
    summary: "Child oriented, based on activities, presentation and observation, with the teacher as a helper.",
    paragraphs: [],
    list: [
      "Montessori method is a child oriented ie., each individual is a master where as other method is adult oriented.",
      "This method is based on scientific theories and principles therefore the result will be definite where as other methods are not.",
      "This method is based on activities, presentation and observation where as other methods are based on the traditional teaching technique.",
      "In this method the child decides the activities and set his own tasks where as in other methods the tasks are pre set by the adults.",
      "In this method the children learn activities with help of various apparatus and the teacher becomes a helper where as in other methods the child learns what the teacher preach and the teacher becomes the driving force.",
      "In this method about thirty active healthy human beings lives their own life in an environment specially prepared to give them the best choices of all round development where as in other methods pupils are just a student learning in a school environment.",
    ],
    closing:
      "Parents should understand that a Montessori school is neither a baby-sitting service nor a play school that prepares a child for traditional kindergarten, rather, it is a unique cycle of learning designed to take advantage of the child's sensitive years between three and six, when he can absorb information from an enriched environment. A child who acquires the basic skills of reading and arithmetic in this natural way has the advantage of beginning his education without drudgery, boredom or discouragement. By pursuing his individual interest in a Montessori classroom he gains an early enthusiasm for learning which is the key to the beginning a truly educated person.",
  },
];

export const mariaMontessori = {
  image: lk("2014/10/maria-montessori-1-638.jpg"),
  portrait: lk("2020/09/Maria_Montessori1913.png"),
  // Shortened from the long biography page on lkms.in.
  text: "Dr. Maria Montessori (31 August 1870 – 6 May 1952) was an Italian physician and educator. Her method of education, built on the child's own activity and a prepared classroom, is followed in schools around the world, including Little Kingdom.",
};

// Time tables: periods 1 to 6, Monday to Friday.
export const days = ["MON", "TUE", "WED", "THU", "FRI"] as const;

export const timetables: { standard: string; rows: string[][] }[] = [
  {
    standard: "Standard I",
    rows: [
      ["ENGLISH", "MATHS", "COMPUTER", "EVS", "TAMIL", "HINDI"],
      ["ENGLISH", "ECA", "CE", "MATHS", "TAMIL", "MA"],
      ["ENGLISH", "MATHS", "COMPUTER", "EVS", "TAMIL", "P.T.E"],
      ["ENGLISH", "MATHS", "MATHS", "EVS", "HINDI", "ECA"],
      ["ENGLISH", "MATHS", "CE", "EVS", "TAMIL", "ACTION"],
    ],
  },
  {
    standard: "Standard II",
    rows: [
      ["ENGLISH", "TAMIL", "MATHS", "EVS", "HINDI", "C E"],
      ["ENGLISH", "ECA", "MATHS", "COMPUTER", "C E", "M A"],
      ["ENGLISH", "TAMIL", "MATHS", "MATHS [A]", "EVS", "HINDI"],
      ["ENGLISH", "TAMIL", "MATHS", "COMPUTER", "EVS", "ECA"],
      ["ENGLISH", "TAMIL", "MATHS", "EVS", "ACTION", "P.T.E"],
    ],
  },
  {
    standard: "Standard III",
    rows: [
      ["TAMIL", "MATHS", "ENGLISH", "C E", "EVS", "M A"],
      ["TAMIL", "MATHS", "ENGLISH", "EVS", "EVS", "P.T.E"],
      ["TAMIL", "MATHS", "ENGLISH", "C E", "EVS", "COMPUTER"],
      ["TAMIL", "MATHS", "ENGLISH", "EVS", "ECA", "HINDI"],
      ["TAMIL", "MATHS", "ENGLISH", "HINDI", "COMPUTER", "EVS"],
    ],
  },
  {
    standard: "Standard IV",
    rows: [
      ["ENGLISH", "EVS", "TAMIL", "MATHS", "COMPUTER", "M A"],
      ["ENGLISH", "TAMIL", "ECA", "MATHS", "COMPUTER", "P.T.E"],
      ["ENGLISH", "EVS", "TAMIL", "EVS", "MATHS", "COMPUTER"],
      ["ENGLISH", "EVS", "TAMIL", "MATHS", "ECA", "HINDI"],
      ["ENGLISH", "EVS", "TAMIL", "MATHS", "COMPUTER", "EVS"],
    ],
  },
  {
    standard: "Standard V",
    rows: [
      ["MATHS", "ENGLISH", "EVS", "TAMIL", "EVS", "M A"],
      ["MATHS", "ENGLISH", "ECA", "TAMIL", "HINDI", "C E"],
      ["MATHS", "ENGLISH", "EVS", "TAMIL", "C E", "P.T.E"],
      ["MATHS", "ENGLISH", "EVS", "TAMIL", "ECA", "COMPUTER"],
      ["MATHS", "ENGLISH", "EVS", "TAMIL", "COMPUTER", "HINDI"],
    ],
  },
];

// Notice board: weekly test time table, one cell per day.
export const weeklyTests: { standard: string; tests: string[] }[] = [
  { standard: "STD-I", tests: ["COMPUTER", "TAMIL, HINDI", "EVS", "MATHS, G.K", "ENGLISH"] },
  { standard: "STD-II", tests: ["ENGLISH", "TAMIL, G.K", "COMPUTER", "EVS, HINDI", "MATHS"] },
  { standard: "STD-III", tests: ["ENGLISH, G.K", "TAMIL, SCIENCE", "SOCIAL, HINDI", "MATHS", "COMPUTER"] },
  { standard: "STD-IV", tests: ["ENGLISH", "MATHS, COMPUTER", "TAMIL, SCIENCE", "SOCIAL, HINDI", "G.K"] },
  { standard: "STD-V", tests: ["MATHS", "HINDI, SCIENCE", "SOCIAL, COMPUTER", "TAMIL, G.K", "ENGLISH"] },
];

// Events page on lkms.in (2016).
export const events2016 = [
  {
    title: "Montessori kids enjoying the fruit salad prepared by themselves",
    photos: [lk("2016/07/IMG_8145.jpg"), lk("2016/07/IMG_8110.jpg"), lk("2016/07/IMG_8134.jpg")],
  },
  {
    title: "Field trip for the first std students to the pond and pottery",
    photos: [lk("2016/07/IMG_8162.jpg"), lk("2016/07/IMG_8166.jpg"), lk("2016/07/IMG_8151.jpg"), lk("2016/07/IMG_8159.jpg")],
  },
];

export type Album = { title: string; href?: string; cover?: string; video?: string };

// Photo gallery albums on lkms.in, newest year first.
export const albumYears: { year: string; albums: Album[] }[] = [
  {
    year: "2026 – 27",
    albums: [
      { title: "Literary Association – October 2026", href: lkPage("/literary-association-oct-2026/") },
      { title: "Literary Association – August 2026", href: lkPage("/literary-association-2026/") },
      { title: "Onam Celebration 2026", href: lkPage("/onam-celebration-2026/") },
      { title: "Educational Development Day 2026" },
    ],
  },
  {
    year: "2025 – 26",
    albums: [
      { title: "Annual Day 2025 – 2026", href: lkPage("/annual-day-2025-2026/"), video: "e1G7E0L7zyE" },
      { title: "Christmas Day Celebration 2025", href: lkPage("/christmas-day-celebration-2025/") },
      { title: "Literary Association – November 2025", href: lkPage("/literary-association-november-2025/") },
      { title: "Sports Day 2025", href: lkPage("/sports-day-2025/") },
      { title: "Literary Association – October 2025", href: lkPage("/literary-association-october-2025/"), cover: lk("2025/10/Literary-Association-1024x576.jpeg") },
      { title: "Teachers Day & Onam Celebration 2025", href: lkPage("/teachers-day-onam-celebration/") },
      { title: "Literary Association – August 2025", href: lkPage("/literary-association-2/") },
      { title: "Independence Day 2025", href: lkPage("/independance-day-2025/") },
      { title: "Literary Association – July 2025", href: lkPage("/literary-association/") },
      { title: "Educational Development Day 2025", href: lkPage("/educational-development-day-2025/") },
    ],
  },
  {
    year: "2024 – 25",
    albums: [
      { title: "School Day 2024 – 2025", href: lkPage("/school-day-2024-2025/") },
      { title: "Christmas Day Celebration 2024", href: lkPage("/christmas-day-celebration-2024/") },
      { title: "Sports Day 2024 – 25", href: lkPage("/sports-day-2024-25/") },
      { title: "Diwali Competitions 2024", href: lkPage("/diwali-competition-2024/"), cover: lk("2024/11/WhatsApp-Image-2024-11-07-at-9.55.16-AM-225x300.jpeg") },
      { title: "Independence Day Flex Model", href: lkPage("/educational-day/gallery/independence-day-flex-model/"), cover: lk("2024/08/Independence-Day-Flex-model.jpg") },
      { title: "Onam Celebrations 2024", href: lkPage("/onam-celebrations-2024/"), cover: lk("2024/09/WhatsApp-Image-2024-09-16-at-11.52.07-AM-225x300.jpeg") },
      { title: "Teachers Day 2024", href: lkPage("/teachers-day-2024/"), cover: lk("2024/09/1-300x225.jpg") },
      { title: "Independence Day 2024", href: lkPage("/independence-day-2024/"), cover: lk("2024/08/Untitled-design-200x300.png") },
    ],
  },
  {
    year: "2022 – 24",
    albums: [
      { title: "Christmas Day Celebration 2023", href: lkPage("/christmas-day-celebration-2023/"), cover: lk("2024/01/1-300x225.jpg") },
      { title: "Children's Day 2023", href: lkPage("/childrens-day-2023/"), cover: lk("2023/11/Childrens-Day-2023-1-300x300.jpg") },
      { title: "Teachers Day 2023", href: lkPage("/teachers-day-2023/"), cover: lk("2023/09/Teachers-Day-2023-300x300.jpg") },
      { title: "Onam Celebration 2023", href: lkPage("/onam-celebration-2023/"), cover: lk("2023/09/II-MONTESSORI-300x225.jpg") },
      { title: "Independence Day 2023", href: lkPage("/independence-day-2023/"), cover: lk("2023/08/IMG_20230814_112859-300x197.jpg") },
      { title: "Medical Camp 2023", href: lkPage("/medical-screening-2023/"), cover: lk("2023/08/6-300x169.jpeg") },
      { title: "Education Development Day 2023", href: lkPage("/education-development-day-2023/"), cover: lk("2023/07/KAMARAJAR-300x169.jpeg") },
      { title: "Farewell Day 2022 – 2023", href: lkPage("/farewell-day-2022-2023/"), cover: lk("2023/03/IMG_20230324_130014-300x225.jpg") },
      { title: "Pongal Celebration", href: lkPage("/pongal-celebration/"), cover: lk("2023/01/6-300x225.jpg") },
      { title: "Christmas Day Celebration 2022", href: lkPage("/christmas-day-celebration-2022/"), cover: lk("2022/12/4-300x225.jpg") },
      { title: "Deepavali Poster Making", href: lkPage("/deepavali-poster-making/"), cover: lk("2022/10/5-300x135.jpg") },
      { title: "Updates & Notifications", href: lkPage("/updates-notifications/"), cover: lk("2022/09/select-19-300x225.jpg") },
      { title: "Onam Celebration 2022", href: lkPage("/onam-celebration-2022/"), cover: lk("2022/09/onam-11-300x225.jpg") },
      { title: "Teachers Day Celebration 2022", href: lkPage("/teachers-day-celebration/"), cover: lk("2022/09/Assembly-pledge-300x225.jpg") },
      { title: "Teachers Day 2022", href: lkPage("/teachers-day/"), cover: lk("2022/08/III-STD-3-1-300x225.jpeg") },
      { title: "Educational Day 2022", href: lkPage("/educational-day/"), cover: lk("2022/07/IMG_20220715_103807-1-300x225.jpg") },
    ],
  },
];

export const parents = [
  {
    name: "Ravi, C.",
    role: "Assistant Professor, Department of Zoology, Thiagarajar College, Madurai – 625 009",
    quote:
      "I am very happy to write a few words about the Little Kingdom Montessori School, Asaripallam, where my two sons are studying. It is really a wonderful school where quality education has been imparted with ethical, moral and cultural values. Their teaching-learning methodology really brings the best out of a student, where in, every student is given individual attention. There are a plenty of extra-curricular activities and the students' skills are fine tuned with utmost care which helps the student to develop into a complete personality. My kids enjoy their classes and going school is a pleasure for them. I appreciate the commitment of the Principal and the teachers which I believe is the strength of the Institution. I wish success in all their future endeavors.",
  },
];

export const about = {
  foundation:
    "The Little Kingdom Montessori Nursery and Primary School is managed and controlled by St. JOHN FOUNDATION, a charitable trust registered under the Trust Act. The trust functions at No.14-18/2, East of Medical College, Asaripallam, Nagercoil – 629201",
  correspondent:
    "Dr. J. John Ohilvi, M.Com., LLB., FCS, Phd. is the correspondent of the school. He is basically a Secretarial Auditor by profession. He has made varieties of studies and research in basic children education.",
  principal: "Dr. J. R. Jaya Mary, principal, has completed her Doctorate in child education.",
  principalPhoto: lk("2012/03/Principal.jpg"),
};

export const applicationForm = lk("2021/05/Application-Form.docx");

// "How does this differ", split into the Montessori side and the other side.
export const compare = (montessori.find((m) => m.list)?.list ?? []).map((item) => {
  const [m, o] = item.split(/\s*where as\s*/i);
  const tidy = (s: string) => s.replace(/^./, (c) => c.toUpperCase()).replace(/\.$/, "");
  return { montessori: tidy(m), other: tidy(o ?? "") };
});

export const allAlbums = albumYears.flatMap((y) => y.albums.map((a) => ({ ...a, year: y.year })));
