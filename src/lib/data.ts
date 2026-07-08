import type {
  Achievement,
  Category,
  Comment,
  Community,
  Conversation,
  LeaderboardEntry,
  Notification,
  OrderItem,
  PayoutItem,
  Post,
  Profile,
  RankingWeight,
  ReportItem,
  TopicMap,
  PaymentVerification,
  MembershipHistoryItem,
  CreatorWallet,
  InvoiceItem,
  PaymentSettings,
} from "./types";

// ---- image helpers (real Unsplash + pravatar) ----
const U = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const A = (n: number) => `https://i.pravatar.cc/200?img=${n}`;

export const CATEGORIES: Category[] = [
  { id: "c1", name: "Technology", slug: "technology", icon: "💻", language: "en", postCount: 1240 },
  { id: "c2", name: "Science", slug: "science", icon: "🔬", language: "en", postCount: 870 },
  { id: "c3", name: "Education", slug: "education", icon: "📚", language: "en", postCount: 1530 },
  { id: "c4", name: "Career", slug: "career", icon: "💼", language: "en", postCount: 640 },
  { id: "c5", name: "Finance", slug: "finance", icon: "📈", language: "en", postCount: 510 },
  { id: "c6", name: "Business", slug: "business", icon: "🏢", language: "en", postCount: 430 },
  { id: "c7", name: "Health", slug: "health", icon: "🩺", language: "en", postCount: 920 },
  { id: "c8", name: "Fitness", slug: "fitness", icon: "🏋️", language: "en", postCount: 760 },
  { id: "c9", name: "Psychology", slug: "psychology", icon: "🧠", language: "en", postCount: 480 },
  { id: "c10", name: "Self Development", slug: "self-development", icon: "🌱", language: "en", postCount: 690 },
  { id: "c11", name: "History", slug: "history", icon: "🏛️", language: "en", postCount: 560 },
  { id: "c12", name: "Politics", slug: "politics", icon: "🗳️", language: "en", postCount: 300 },
  { id: "c13", name: "Government", slug: "government", icon: "⚖️", language: "en", postCount: 280 },
  { id: "c14", name: "Law", slug: "law", icon: "📜", language: "en", postCount: 240 },
  { id: "c15", name: "Spirituality", slug: "spirituality", icon: "🧘", language: "en", postCount: 400 },
  { id: "c16", name: "Travel", slug: "travel", icon: "✈️", language: "en", postCount: 880 },
  { id: "c17", name: "Food", slug: "food", icon: "🍜", language: "en", postCount: 1020 },
  { id: "c18", name: "Entertainment", slug: "entertainment", icon: "🎬", language: "en", postCount: 700 },
  { id: "c19", name: "Gaming", slug: "gaming", icon: "🎮", language: "en", postCount: 610 },
  { id: "c20", name: "Sports", slug: "sports", icon: "⚽", language: "en", postCount: 540 },
  { id: "c21", name: "Design", slug: "design", icon: "🎨", language: "en", postCount: 650 },
  { id: "c22", name: "Photography", slug: "photography", icon: "📷", language: "en", postCount: 480 },
  { id: "c23", name: "DIY", slug: "diy", icon: "🛠️", language: "en", postCount: 360 },
  { id: "c24", name: "Environment", slug: "environment", icon: "🌍", language: "en", postCount: 420 },
  { id: "c25", name: "Animals", slug: "animals", icon: "🐾", language: "en", postCount: 520 },
  { id: "c26", name: "Parenting", slug: "parenting", icon: "🍼", language: "en", postCount: 310 },
  { id: "c27", name: "Lifestyle", slug: "lifestyle", icon: "🌿", language: "en", postCount: 740 },
  { id: "c28", name: "News", slug: "news", icon: "📰", language: "en", postCount: 290 },
];

export const USERS: Profile[] = [
  {
    id: "u1",
    username: "aravind.py",
    displayName: "Aravind Menon",
    avatarUrl: A(12),
    bio: "Ex-MIT researcher teaching Python & AI to 1M+ learners. Building the future of knowledge.",
    expertiseTags: ["Python", "Machine Learning", "AI", "Data Science"],
    followerCount: 184230,
    followingCount: 142,
    isVerified: true,
    streakCount: 47,
    totalLearningMinutes: 9820,
    planType: "pro",
    publicTranscriptEnabled: true,
    joinedAt: "2023-01-12",
  },
  {
    id: "u2",
    username: "dr.neha",
    displayName: "Dr. Neha Sharma",
    avatarUrl: A(45),
    bio: "Neuroscientist @ IISc. I explain how your brain actually learns. TEDx speaker.",
    expertiseTags: ["Neuroscience", "Psychology", "Memory", "Health"],
    followerCount: 98210,
    followingCount: 88,
    isVerified: true,
    streakCount: 21,
    totalLearningMinutes: 5400,
    planType: "pro",
    publicTranscriptEnabled: true,
    joinedAt: "2023-03-02",
  },
  {
    id: "u3",
    username: "codewithraj",
    displayName: "Raj Patel",
    avatarUrl: A(33),
    bio: "Full-stack engineer. I make React & system design click for everyone.",
    expertiseTags: ["React", "TypeScript", "System Design", "Web"],
    followerCount: 76200,
    followingCount: 210,
    isVerified: true,
    streakCount: 12,
    totalLearningMinutes: 4100,
    planType: "free",
    publicTranscriptEnabled: false,
    joinedAt: "2023-05-19",
  },
  {
    id: "u4",
    username: "fitwithsara",
    displayName: "Sara Kapoor",
    avatarUrl: A(5),
    bio: "Celebrity fitness coach. Science-backed workouts you can do anywhere.",
    expertiseTags: ["Fitness", "Nutrition", "Calisthenics"],
    followerCount: 134500,
    followingCount: 64,
    isVerified: true,
    streakCount: 63,
    totalLearningMinutes: 7200,
    planType: "pro",
    publicTranscriptEnabled: true,
    joinedAt: "2022-11-08",
  },
  {
    id: "u5",
    username: "upscguru",
    displayName: "Vikram Singh",
    avatarUrl: A(60),
    bio: "IAS mentor. Cracked UPSC in top 50. Daily notes for aspirants.",
    expertiseTags: ["UPSC", "History", "Polity", "Governance"],
    followerCount: 211000,
    followingCount: 33,
    isVerified: true,
    streakCount: 8,
    totalLearningMinutes: 12300,
    planType: "enterprise",
    publicTranscriptEnabled: true,
    joinedAt: "2022-06-21",
  },
  {
    id: "u6",
    username: "designbykai",
    displayName: "Kai Verma",
    avatarUrl: A(15),
    bio: "Product designer. I teach design systems & UX that users love.",
    expertiseTags: ["Design", "UX", "Figma", "Branding"],
    followerCount: 58900,
    followingCount: 121,
    isVerified: false,
    streakCount: 3,
    totalLearningMinutes: 2200,
    planType: "free",
    publicTranscriptEnabled: false,
    joinedAt: "2023-08-30",
  },
  {
    id: "me",
    username: "you",
    displayName: "You",
    avatarUrl: A(8),
    bio: "Lifelong learner exploring technology, science & design on IGRAPH.",
    expertiseTags: ["Python", "Design", "Fitness"],
    followerCount: 38,
    followingCount: 54,
    isVerified: false,
    streakCount: 5,
    totalLearningMinutes: 320,
    planType: "free",
    publicTranscriptEnabled: false,
    joinedAt: "2024-09-01",
  },
];

const userById = (id: string) => USERS.find((u) => u.id === id)!;

// ---------- helper builders ----------
function comment(
  id: string,
  postId: string,
  userId: string,
  content: string,
  likeCount: number,
  createdAt: string,
  isCreatorReply = false,
  replies: Comment[] = []
): Comment {
  const u = userById(userId);
  return {
    id,
    postId,
    userId,
    userName: u.displayName,
    userAvatar: u.avatarUrl,
    isCreatorReply,
    content,
    likeCount,
    createdAt,
    replies,
  };
}

// ---------- POSTS ----------
export const POSTS: Post[] = [
  {
    id: "p1",
    creatorId: "u1",
    categoryId: "c1",
    title: "Python for Absolute Beginners: Write Your First Program in 20 Minutes",
    slug: "python-absolute-beginners",
    description:
      "A complete first lesson in Python — variables, loops, functions and your very first script, all in one place.",
    thumbnailUrl: U("1518770660439-4636190af475"),
    contentTypes: ["video", "article", "quiz", "pdf", "audio"],
    contentTypesPrimary: "video",
    tags: ["python", "beginner", "programming", "coding"],
    difficulty: "beginner",
    estimatedMinutes: 35,
    totalViews: 184230,
    totalCompletions: 91200,
    totalSaves: 24800,
    totalLikes: 31200,
    avgQuizScore: 78,
    contentQualityScore: 94,
    isFeatured: true,
    isTrending: true,
    publishedAt: "2024-11-02T09:00:00Z",
    creator: userById("u1"),
    category: CATEGORIES[0],
    video: {
      id: "m1",
      mediaType: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      thumbnailUrl: U("1518770660439-4636190af475"),
      durationSeconds: 1240,
      isPrimary: true,
    },
    images: [
      { id: "i1", mediaType: "image", url: U("1526374965328-7f61d4dc18c5"), thumbnailUrl: U("1526374965328-7f61d4dc18c5"), caption: "Your first Python REPL" },
      { id: "i2", mediaType: "image", url: U("1542831371-29b0f74f9713"), thumbnailUrl: U("1542831371-29b0f74f9713"), caption: "Variables in memory" },
    ],
    audio: {
      id: "a1",
      mediaType: "audio",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      thumbnailUrl: U("1518770660439-4636190af475"),
      durationSeconds: 760,
    },
    pdf: {
      id: "pdf1",
      mediaType: "pdf",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      thumbnailUrl: U("1532012197267-da84d127e765"),
    },
    articleHtml: `
      <h2>Why Python is the best first language</h2>
      <p>Python reads almost like English. You can write <code>print("hello")</code> and immediately see output — no boilerplate, no compiling step. That instant feedback loop is exactly what keeps beginners motivated.</p>
      <h3>1. Variables & types</h3>
      <p>A variable is just a named box in memory. Assign with a single equals sign:</p>
      <pre><code>name = "Aravind"
age = 30
score = 95.5</code></pre>
      <p>Python infers the type for you. Strings, integers and floats all work out of the box.</p>
      <h3>2. Loops</h3>
      <p><code>for</code> loops let you repeat work. Here we greet three learners:</p>
      <pre><code>learners = ["Sara", "Raj", "Kai"]
for l in learners:
    print("Welcome", l)</code></pre>
      <blockquote>Tip: indentation is syntax in Python. Four spaces = one block.</blockquote>
      <h3>3. Functions</h3>
      <p>Wrap logic in a function so you can reuse it:</p>
      <pre><code>def add(a, b):
    return a + b

print(add(2, 3))  # 5</code></pre>
      <p>That's it — you now have the building blocks of every Python program. Take the quiz to lock it in!</p>
    `,
    articleSections: [
      { heading: "Why Python is the best first language", level: 2, html: "" },
      { heading: "1. Variables & types", level: 3, html: "" },
      { heading: "2. Loops", level: 3, html: "" },
      { heading: "3. Functions", level: 3, html: "" },
    ],
    quiz: {
      id: "q1",
      title: "Test Your Python Basics",
      passingScore: 60,
      timeLimitMinutes: 8,
      questionCount: 5,
      difficulty: "easy",
      questions: [
        { id: "qq1", questionText: "How do you print text in Python?", questionType: "mcq", options: ['echo("hi")', 'print("hi")', 'console.log("hi")', 'say("hi")'], correctAnswer: 'print("hi")', explanation: "print() is Python's built-in output function.", difficulty: "easy" },
        { id: "qq2", questionText: "Which symbol assigns a value to a variable?", questionType: "mcq", options: ["=>", "==", "=", ":"], correctAnswer: "=", explanation: "A single = assigns; == compares.", difficulty: "easy" },
        { id: "qq3", questionText: "Indentation in Python is optional.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "Indentation defines code blocks — it is required.", difficulty: "easy" },
        { id: "qq4", questionText: "What does this return? def add(a,b): return a+b → add(2,3)", questionType: "mcq", options: ["23", "5", "None", "Error"], correctAnswer: "5", explanation: "2 + 3 = 5.", difficulty: "easy" },
        { id: "qq5", questionText: "A list in Python is written with...", questionType: "mcq", options: ["{} ", "[]", "()", "<>"], correctAnswer: "[]", explanation: "Square brackets define a list.", difficulty: "easy" },
      ],
    },
    resources: [
      { id: "r1", title: "Python Cheat Sheet (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 482000, downloadCount: 18230 },
      { id: "r2", title: "Starter Code Templates", fileUrl: "#", fileType: "zip", fileSizeBytes: 12400, downloadCount: 9100 },
    ],
    references: [
      { id: "ref1", title: "Official Python Docs — Tutorial", url: "https://docs.python.org/3/tutorial/", sourceType: "website" },
      { id: "ref2", title: "Automate the Boring Stuff (book)", url: "https://automatetheboringstuff.com/", sourceType: "book" },
    ],
    aiSummary:
      "This post teaches absolute beginners Python through a 20-minute video, a written article, an 8-minute quiz, a downloadable cheat sheet, and an audio version. Key topics: variables & dynamic typing, for-loops, and reusable functions. By the end you can write and run your first script. Average quiz score is 78%, making it one of the highest-quality beginner posts on IGRAPH.",
    flashcards: [
      { id: "f1", front: "How do you print in Python?", back: "print(\"text\")" },
      { id: "f2", front: "What defines a code block?", back: "Indentation (4 spaces)" },
      { id: "f3", front: "How do you create a function?", back: "def name(args): ..." },
    ],
    comments: [
      comment("cm1", "p1", "u3", "Finally a beginner tutorial that doesn't assume I know anything. The audio version is gold for my commute!", 42, "2024-11-03T10:00:00Z", false, [
        comment("cm1r1", "p1", "u1", "Thanks Raj! More are coming — subscribe to the path 🚀", 18, "2024-11-03T11:00:00Z", true),
      ]),
      comment("cm2", "p1", "u4", "Took the quiz, got 100. The cheat sheet is now pinned on my wall.", 12, "2024-11-04T08:30:00Z"),
    ],
    relatedSlugs: ["react-from-scratch", "ml-intuition", "system-design-basics"],
  },
  {
    id: "p2",
    creatorId: "u2",
    categoryId: "c9",
    title: "How Your Brain Actually Forms Memories (and How to Study Better)",
    slug: "how-brain-forms-memories",
    description:
      "The neuroscience of learning & memory — spaced repetition, sleep, and why cramming fails. With a quiz and a study planner PDF.",
    thumbnailUrl: U("1620712943543-bcc4688e7485"),
    contentTypes: ["video", "article", "quiz", "pdf", "audio"],
    contentTypesPrimary: "video",
    tags: ["neuroscience", "memory", "study", "psychology", "learning"],
    difficulty: "beginner",
    estimatedMinutes: 28,
    totalViews: 98210,
    totalCompletions: 64100,
    totalSaves: 31200,
    totalLikes: 22800,
    avgQuizScore: 82,
    contentQualityScore: 96,
    isFeatured: true,
    isTrending: true,
    publishedAt: "2024-10-20T09:00:00Z",
    creator: userById("u2"),
    category: CATEGORIES[8],
    video: { id: "m2", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1620712943543-bcc4688e7485"), durationSeconds: 980, isPrimary: true },
    images: [{ id: "i3", mediaType: "image", url: U("1559757175-5700dde675bc"), thumbnailUrl: U("1559757175-5700dde675bc"), caption: "Hippocampus — your memory hub" }],
    audio: { id: "a2", mediaType: "audio", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", thumbnailUrl: U("1620712943543-bcc4688e7485"), durationSeconds: 900 },
    pdf: { id: "pdf2", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1503676260728-1c00da094a0b") },
    articleHtml: `
      <h2>Memory is reconstruction, not recording</h2>
      <p>Every time you recall something, your brain rebuilds it. That's why memories drift. The trick to durable memory is <strong>retrieval practice</strong>: testing yourself, not re-reading.</p>
      <h3>Spaced repetition</h3>
      <p>Review at expanding intervals — 1 day, 3 days, 7 days, 21 days. Each successful retrieval strengthens the neural pathway.</p>
      <h3>Sleep consolidates</h3>
      <p>During deep sleep, the hippocampus replays the day's learning to the neocortex. Pull an all-nighter and you forget up to 40% more.</p>
      <blockquote>Studying 30 minutes a day for a week beats 3.5 hours the night before.</blockquote>
    `,
    articleSections: [{ heading: "Memory is reconstruction, not recording", level: 2, html: "" }, { heading: "Spaced repetition", level: 3, html: "" }, { heading: "Sleep consolidates", level: 3, html: "" }],
    quiz: {
      id: "q2", title: "Memory Mastery Quiz", passingScore: 60, timeLimitMinutes: 6, questionCount: 5, difficulty: "easy",
      questions: [
        { id: "q2q1", questionText: "Which practice best builds long-term memory?", questionType: "mcq", options: ["Re-reading", "Retrieval practice (testing)", "Highlighting", "Listening once"], correctAnswer: "Retrieval practice (testing)", explanation: "Testing yourself strengthens memory far more than passive review.", difficulty: "easy" },
        { id: "q2q2", questionText: "Sleep has no effect on learning.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "Deep sleep consolidates memories.", difficulty: "easy" },
        { id: "q2q3", questionText: "Spaced repetition means reviewing...", questionType: "mcq", options: ["All at once", "At expanding intervals", "Only once", "Never"], correctAnswer: "At expanding intervals", explanation: "Expanding intervals beat cramming.", difficulty: "easy" },
        { id: "q2q4", questionText: "Cramming the night before is optimal.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "Cramming leads to rapid forgetting.", difficulty: "easy" },
        { id: "q2q5", questionText: "Which brain region is key for new memories?", questionType: "mcq", options: ["Amygdala", "Hippocampus", "Cerebellum", "Brainstem"], correctAnswer: "Hippocampus", explanation: "The hippocampus is central to memory formation.", difficulty: "easy" },
      ],
    },
    resources: [{ id: "r3", title: "Spaced Repetition Planner (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 320000, downloadCount: 24100 }],
    references: [{ id: "ref3", title: "Make It Stick (book)", url: "https://www.amazon.com/Make-Stick-Science-Successful-Learning/dp/0674729013", sourceType: "book" }],
    aiSummary: "Dr. Neha explains memory as reconstruction, not recording. The post covers retrieval practice, spaced repetition at expanding intervals, and the role of sleep in consolidation. Includes a study planner PDF and a 6-minute quiz. Perfect for students who want to study smarter, not longer.",
    flashcards: [{ id: "f4", front: "Best way to remember?", back: "Test yourself (retrieval)" }, { id: "f5", front: "What consolidates memory?", back: "Deep sleep" }],
    comments: [comment("cm3", "p2", "u5", "Sharing this with every UPSC aspirant I mentor. The spaced repetition point is underrated.", 31, "2024-10-21T09:00:00Z"), comment("cm4", "p2", "u6", "The audio + article combo helped me a lot. Thank you!", 9, "2024-10-22T12:00:00Z")],
    relatedSlugs: ["python-absolute-beginners", "deep-focus", "ml-intuition"],
  },
  {
    id: "p3",
    creatorId: "u3",
    categoryId: "c1",
    title: "React 19 from Scratch: Build a Real App Without the Boilerplate",
    slug: "react-from-scratch",
    description: "Understand components, hooks, and state by building a working todo app — video walkthrough + article + quiz.",
    thumbnailUrl: U("1555066931-4365d14bab8c"),
    contentTypes: ["video", "article", "quiz", "pdf"],
    contentTypesPrimary: "video",
    tags: ["react", "frontend", "javascript", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 42,
    totalViews: 76300,
    totalCompletions: 38100,
    totalSaves: 15600,
    totalLikes: 18900,
    avgQuizScore: 71,
    contentQualityScore: 91,
    isFeatured: false,
    isTrending: true,
    publishedAt: "2024-11-10T09:00:00Z",
    creator: userById("u3"),
    category: CATEGORIES[0],
    video: { id: "m3", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1555066931-4365d14bab8c"), durationSeconds: 1500, isPrimary: true },
    images: [{ id: "i4", mediaType: "image", url: U("1461749280684-dccba630e2f6"), thumbnailUrl: U("1461749280684-dccba630e2f6"), caption: "Component tree" }],
    pdf: { id: "pdf3", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `
      <h2>Components are just functions</h2>
      <p>In React, a component is a function that returns UI. <code>function App(){ return <h1>Hi</h1> }</code>.</p>
      <h3>State with useState</h3>
      <pre><code>const [count, setCount] = useState(0)</code></pre>
      <p>Calling <code>setCount</code> re-renders the component with the new value.</p>
      <h3>Effects with useEffect</h3>
      <p>Run side-effects (fetching, subscriptions) after render.</p>
    `,
    articleSections: [{ heading: "Components are just functions", level: 2, html: "" }, { heading: "State with useState", level: 3, html: "" }, { heading: "Effects with useEffect", level: 3, html: "" }],
    quiz: { id: "q3", title: "React Basics Quiz", passingScore: 60, timeLimitMinutes: 8, questionCount: 5, difficulty: "easy", questions: [
      { id: "q3q1", questionText: "A React component is...", questionType: "mcq", options: ["A class only", "A function returning UI", "An HTML file", "A database"], correctAnswer: "A function returning UI", explanation: "Components are functions returning JSX.", difficulty: "easy" },
      { id: "q3q2", questionText: "useState returns...", questionType: "mcq", options: ["A number", "[value, setter]", "Nothing", "A string"], correctAnswer: "[value, setter]", explanation: "It returns the current value and a setter.", difficulty: "easy" },
      { id: "q3q3", questionText: "useEffect runs during render.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "It runs after render (and on deps change).", difficulty: "easy" },
      { id: "q3q4", questionText: "JSX stands for...", questionType: "mcq", options: ["JavaScript XML", "Java Syntax", "JSON X", "None"], correctAnswer: "JavaScript XML", explanation: "JSX is a syntax extension.", difficulty: "easy" },
      { id: "q3q5", questionText: "Props are...", questionType: "mcq", options: ["Mutable state", "Read-only inputs", "CSS", "Events"], correctAnswer: "Read-only inputs", explanation: "Props flow into components read-only.", difficulty: "easy" },
    ] },
    resources: [{ id: "r4", title: "React Cheat Sheet (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 210000, downloadCount: 12300 }],
    references: [{ id: "ref4", title: "React Docs", url: "https://react.dev", sourceType: "website" }],
    aiSummary: "Raj builds a real todo app in React 19, explaining components as functions, useState for state, and useEffect for side effects. Includes a PDF cheat sheet and beginner-friendly quiz.",
    flashcards: [{ id: "f6", front: "What does useState return?", back: "[value, setValue]" }],
    comments: [comment("cm5", "p3", "u1", "Clean explanation. The hooks mental model finally clicked.", 22, "2024-11-11T08:00:00Z")],
    relatedSlugs: ["python-absolute-beginners", "system-design-basics", "design-systems"],
  },
  {
    id: "p4",
    creatorId: "u4",
    categoryId: "c8",
    title: "15-Minute Home Workout: No Equipment, Science-Backed",
    slug: "home-workout-no-equipment",
    description: "A full-body routine you can do in your bedroom. Follow-along video, printable plan, and a form quiz.",
    thumbnailUrl: U("1571019613454-1cb2f99b2d8b"),
    contentTypes: ["video", "article", "quiz", "pdf", "audio"],
    contentTypesPrimary: "video",
    tags: ["fitness", "workout", "beginner", "home"],
    difficulty: "beginner",
    estimatedMinutes: 20,
    totalViews: 134500,
    totalCompletions: 88700,
    totalSaves: 41200,
    totalLikes: 30100,
    avgQuizScore: 88,
    contentQualityScore: 95,
    isFeatured: true,
    isTrending: true,
    publishedAt: "2024-09-15T09:00:00Z",
    creator: userById("u4"),
    category: CATEGORIES[7],
    video: { id: "m4", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1571019613454-1cb2f99b2d8b"), durationSeconds: 900, isPrimary: true },
    images: [{ id: "i5", mediaType: "image", url: U("1517836357463-d25dfeac3438"), thumbnailUrl: U("1517836357463-d25dfeac3438"), caption: "Proper squat form" }],
    audio: { id: "a4", mediaType: "audio", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", thumbnailUrl: U("1571019613454-1cb2f99b2d8b"), durationSeconds: 880 },
    pdf: { id: "pdf4", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1490645935967-10de6ba17061") },
    articleHtml: `<h2>Warm up first</h2><p>2 minutes of marching + arm circles prevents injury.</p><h3>The circuit</h3><p>40s work / 20s rest × 3 rounds: squats, push-ups, lunges, planks, mountain climbers.</p><blockquote>Form over speed — slow reps build real strength.</blockquote>`,
    articleSections: [{ heading: "Warm up first", level: 2, html: "" }, { heading: "The circuit", level: 3, html: "" }],
    quiz: { id: "q4", title: "Form Check Quiz", passingScore: 60, timeLimitMinutes: 5, questionCount: 5, difficulty: "easy", questions: [
      { id: "q4q1", questionText: "Should you warm up before?", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Warming up prevents injury.", difficulty: "easy" },
      { id: "q4q2", questionText: "Knees should track over...", questionType: "mcq", options: ["Toes", "Outward", "Backward", "Anywhere"], correctAnswer: "Toes", explanation: "Knees follow the toes in squats.", difficulty: "easy" },
      { id: "q4q3", questionText: "Rest between sets is...", questionType: "mcq", options: ["0s", "20s", "10min", "1hr"], correctAnswer: "20s", explanation: "Short rests keep intensity up.", difficulty: "easy" },
      { id: "q4q4", questionText: "Form is more important than speed.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Quality reps prevent injury.", difficulty: "easy" },
      { id: "q4q5", questionText: "How many rounds?", questionType: "mcq", options: ["1", "3", "10", "0"], correctAnswer: "3", explanation: "3 rounds of the circuit.", difficulty: "easy" },
    ] },
    resources: [{ id: "r5", title: "Printable Workout Plan (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 180000, downloadCount: 33400 }],
    references: [{ id: "ref5", title: "ACSM Guidelines", url: "https://www.acsm.org/", sourceType: "website" }],
    aiSummary: "Sara's 15-minute no-equipment home workout includes a follow-along video, a printable plan, and a form quiz. Science-backed circuit of squats, push-ups, lunges, planks and mountain climbers. 88% average quiz score reflects how clear the instruction is.",
    flashcards: [{ id: "f7", front: "Knees track over?", back: "Your toes" }],
    comments: [comment("cm6", "p4", "u2", "Love that you emphasize form. Sharing with my patients.", 17, "2024-09-16T10:00:00Z")],
    relatedSlugs: ["deep-focus", "nutrition-basics"],
  },
  {
    id: "p5",
    creatorId: "u5",
    categoryId: "c13",
    title: "Indian Polity Made Simple: How Bills Become Laws",
    slug: "indian-polity-bills",
    description: "UPSC-flavoured explainer on the legislative process, with flowchart PDF and a quick test.",
    thumbnailUrl: U("1454165804606-c3d57bc86b40"),
    contentTypes: ["video", "article", "quiz", "pdf"],
    contentTypesPrimary: "article",
    tags: ["upsc", "polity", "government", "law", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 25,
    totalViews: 211000,
    totalCompletions: 132000,
    totalSaves: 98000,
    totalLikes: 45000,
    avgQuizScore: 74,
    contentQualityScore: 93,
    isFeatured: true,
    isTrending: false,
    publishedAt: "2024-08-01T09:00:00Z",
    creator: userById("u5"),
    category: CATEGORIES[12],
    video: { id: "m5", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1454165804606-c3d57bc86b40"), durationSeconds: 1100, isPrimary: true },
    images: [{ id: "i6", mediaType: "image", url: U("1436450412740-6b988ac9ddfa"), thumbnailUrl: U("1436450412740-6b988ac9ddfa"), caption: "Parliament House, New Delhi" }],
    pdf: { id: "pdf5", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>The journey of a Bill</h2><p>A Bill is introduced in either House, debated in stages (First, Second, Third Reading), passed by both Houses, and then receives the President's assent to become law.</p><h3>Money Bill</h3><p>Money Bills can only be introduced in the Lok Sabha and the Rajya Sabha has limited powers over them.</p><blockquote>Article 107–108 of the Constitution governs this process.</blockquote>`,
    articleSections: [{ heading: "The journey of a Bill", level: 2, html: "" }, { heading: "Money Bill", level: 3, html: "" }],
    quiz: { id: "q5", title: "Polity Quick Test", passingScore: 50, timeLimitMinutes: 7, questionCount: 5, difficulty: "easy", questions: [
      { id: "q5q1", questionText: "Who gives assent for a Bill to become law?", questionType: "mcq", options: ["PM", "President", "CJI", "Speaker"], correctAnswer: "President", explanation: "The President's assent enacts a law.", difficulty: "easy" },
      { id: "q5q2", questionText: "Money Bills are introduced in the Lok Sabha.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Only Lok Sabha can introduce Money Bills.", difficulty: "easy" },
      { id: "q5q3", questionText: "How many readings does a Bill have?", questionType: "mcq", options: ["One", "Three", "Ten", "None"], correctAnswer: "Three", explanation: "First, Second, Third readings.", difficulty: "easy" },
      { id: "q5q4", questionText: "Rajya Sabha can reject a Money Bill indefinitely.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "Rajya Sabha has limited powers over Money Bills.", difficulty: "easy" },
      { id: "q5q5", questionText: "Which Article covers this process?", questionType: "mcq", options: ["21", "107–108", "370", "356"], correctAnswer: "107–108", explanation: "Articles 107–108 govern lawmaking.", difficulty: "easy" },
    ] },
    resources: [{ id: "r6", title: "Legislative Flowchart (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 260000, downloadCount: 71000 }],
    references: [{ id: "ref6", title: "Constitution of India", url: "https://www.constitutionofindia.net/", sourceType: "website" }],
    aiSummary: "Vikram breaks down how a Bill becomes law in India: introduction, three readings, passage by both Houses, and Presidential assent. Covers Money Bills and Articles 107–108, with a flowchart PDF and UPSC-style test.",
    flashcards: [{ id: "f8", front: "Who assents to a Bill?", back: "The President" }],
    comments: [comment("cm7", "p5", "u6", "Crystal clear. The flowchart saved me hours.", 14, "2024-08-02T09:00:00Z")],
    relatedSlugs: ["how-brain-forms-memories", "python-absolute-beginners"],
  },
  {
    id: "p6",
    creatorId: "u6",
    categoryId: "c21",
    title: "Design Systems 101: Build a Component Library That Scales",
    slug: "design-systems",
    description: "Tokens, components, docs — the complete beginner guide to design systems with Figma files.",
    thumbnailUrl: U("1553877522-43269d4ea984"),
    contentTypes: ["video", "article", "quiz", "pdf"],
    contentTypesPrimary: "article",
    tags: ["design", "ux", "figma", "systems", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 30,
    totalViews: 58900,
    totalCompletions: 27400,
    totalSaves: 19800,
    totalLikes: 14200,
    avgQuizScore: 69,
    contentQualityScore: 89,
    isFeatured: false,
    isTrending: false,
    publishedAt: "2024-11-18T09:00:00Z",
    creator: userById("u6"),
    category: CATEGORIES[20],
    video: { id: "m6", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1553877522-43269d4ea984"), durationSeconds: 1300, isPrimary: true },
    images: [{ id: "i7", mediaType: "image", url: U("1561070791-2526d30994b5"), thumbnailUrl: U("1561070791-2526d30994b5"), caption: "Color tokens" }],
    pdf: { id: "pdf6", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>What is a design system?</h2><p>A design system is a set of reusable components, guided by clear standards, that together define your product's look and feel.</p><h3>Start with tokens</h3><p>Tokens are the atomic values — colors, spacing, radius. They keep everything consistent.</p><blockquote>Consistency is a feature, not a luxury.</blockquote>`,
    articleSections: [{ heading: "What is a design system?", level: 2, html: "" }, { heading: "Start with tokens", level: 3, html: "" }],
    quiz: { id: "q6", title: "Design Systems Quiz", passingScore: 60, timeLimitMinutes: 6, questionCount: 5, difficulty: "easy", questions: [
      { id: "q6q1", questionText: "Design tokens are...", questionType: "mcq", options: ["Components", "Atomic values (colors, spacing)", "Figma files", "Fonts only"], correctAnswer: "Atomic values (colors, spacing)", explanation: "Tokens are the base values.", difficulty: "easy" },
      { id: "q6q2", questionText: "A design system improves consistency.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Consistency is the main goal.", difficulty: "easy" },
      { id: "q6q3", questionText: "Figma is...", questionType: "mcq", options: ["A language", "A design tool", "A database", "An OS"], correctAnswer: "A design tool", explanation: "Figma is a collaborative design tool.", difficulty: "easy" },
      { id: "q6q4", questionText: "Components should be reusable.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Reuse is the point.", difficulty: "easy" },
      { id: "q6q5", questionText: "Which is an example token?", questionType: "mcq", options: ["--color-primary", "Button", "Card", "Page"], correctAnswer: "--color-primary", explanation: "That's a color token.", difficulty: "easy" },
    ] },
    resources: [{ id: "r7", title: "Figma Starter Kit (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 540000, downloadCount: 15200 }],
    references: [{ id: "ref7", title: "Figma Learn", url: "https://www.figma.com/community", sourceType: "website" }],
    aiSummary: "Kai introduces design systems: reusable components guided by tokens (colors, spacing, radius). Covers why consistency scales teams, with a Figma starter kit and beginner quiz.",
    flashcards: [{ id: "f9", front: "Atomic design values are called?", back: "Tokens" }],
    comments: [comment("cm8", "p6", "u3", "Great intro. Would love a part 2 on docs.", 8, "2024-11-19T09:00:00Z")],
    relatedSlugs: ["react-from-scratch", "python-absolute-beginners"],
  },
  {
    id: "p7",
    creatorId: "u1",
    categoryId: "c2",
    title: "Machine Learning Intuition: What Models Actually Learn",
    slug: "ml-intuition",
    description: "Skip the math first — build intuition for how ML models learn patterns from data. Video + article + quiz.",
    thumbnailUrl: U("1620712943543-bcc4688e7485"),
    contentTypes: ["video", "article", "quiz", "pdf"],
    contentTypesPrimary: "video",
    tags: ["machine-learning", "ai", "intuition", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 33,
    totalViews: 142000,
    totalCompletions: 71000,
    totalSaves: 38000,
    totalLikes: 26000,
    avgQuizScore: 76,
    contentQualityScore: 92,
    isFeatured: true,
    isTrending: true,
    publishedAt: "2024-10-05T09:00:00Z",
    creator: userById("u1"),
    category: CATEGORIES[1],
    video: { id: "m7", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1620712943543-bcc4688e7485"), durationSeconds: 1400, isPrimary: true },
    images: [{ id: "i8", mediaType: "image", url: U("1633356122544-f134324a6cee"), thumbnailUrl: U("1633356122544-f134324a6cee"), caption: "Decision boundary" }],
    pdf: { id: "pdf7", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>Learning = finding a pattern</h2><p>A model learns a function that maps inputs to outputs by minimizing error on examples.</p><h3>Training vs testing</h3><p>Train on seen data, test on unseen data to check it generalizes.</p><blockquote>Garbage in, garbage out — data quality beats fancy algorithms.</blockquote>`,
    articleSections: [{ heading: "Learning = finding a pattern", level: 2, html: "" }, { heading: "Training vs testing", level: 3, html: "" }],
    quiz: { id: "q7", title: "ML Intuition Quiz", passingScore: 60, timeLimitMinutes: 7, questionCount: 5, difficulty: "easy", questions: [
      { id: "q7q1", questionText: "A model learns by...", questionType: "mcq", options: ["Guessing", "Minimizing error on examples", "Copying", "Randomness"], correctAnswer: "Minimizing error on examples", explanation: "Training reduces prediction error.", difficulty: "easy" },
      { id: "q7q2", questionText: "Test data should be unseen.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Testing on unseen data checks generalization.", difficulty: "easy" },
      { id: "q7q3", questionText: "Garbage in, garbage out refers to...", questionType: "mcq", options: ["Hardware", "Data quality", "Speed", "Cost"], correctAnswer: "Data quality", explanation: "Poor data yields poor models.", difficulty: "easy" },
      { id: "q7q4", questionText: "Overfitting means...", questionType: "mcq", options: ["Too simple", "Memorized training data", "Fast training", "Low accuracy"], correctAnswer: "Memorized training data", explanation: "Overfit models fail on new data.", difficulty: "easy" },
      { id: "q7q5", questionText: "Features are...", questionType: "mcq", options: ["Labels", "Input variables", "Outputs", "Errors"], correctAnswer: "Input variables", explanation: "Features are the inputs.", difficulty: "easy" },
    ] },
    resources: [{ id: "r8", title: "ML Cheat Sheet (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 300000, downloadCount: 21000 }],
    references: [{ id: "ref8", title: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", sourceType: "website" }],
    aiSummary: "Aravind builds ML intuition before the math: models learn a function mapping inputs to outputs by minimizing error, and must generalize to unseen data. Covers overfitting and feature quality, with a cheat sheet and quiz.",
    flashcards: [{ id: "f10", front: "What does training minimize?", back: "Prediction error" }],
    comments: [comment("cm9", "p7", "u2", "Intuition-first is the right way to teach ML.", 26, "2024-10-06T09:00:00Z")],
    relatedSlugs: ["python-absolute-beginners", "how-brain-forms-memories"],
  },
  {
    id: "p8",
    creatorId: "u2",
    categoryId: "c10",
    title: "Deep Focus: A 30-Minute Protocol to Beat Procrastination",
    slug: "deep-focus",
    description: "Evidence-based focus protocol with a guided audio session and a habit tracker PDF.",
    thumbnailUrl: U("1503676260728-1c00da094a0b"),
    contentTypes: ["video", "article", "quiz", "pdf", "audio"],
    contentTypesPrimary: "audio",
    tags: ["focus", "productivity", "self-development", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 22,
    totalViews: 69300,
    totalCompletions: 41200,
    totalSaves: 28700,
    totalLikes: 19300,
    avgQuizScore: 80,
    contentQualityScore: 90,
    isFeatured: false,
    isTrending: true,
    publishedAt: "2024-11-22T09:00:00Z",
    creator: userById("u2"),
    category: CATEGORIES[9],
    video: { id: "m8", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1503676260728-1c00da094a0b"), durationSeconds: 700, isPrimary: true },
    images: [{ id: "i9", mediaType: "image", url: U("1499750310107-5fef28a66643"), thumbnailUrl: U("1499750310107-5fef28a66643"), caption: "Focus environment" }],
    audio: { id: "a8", mediaType: "audio", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", thumbnailUrl: U("1503676260728-1c00da094a0b"), durationSeconds: 1800 },
    pdf: { id: "pdf8", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>The 30-minute protocol</h2><p>5 min plan → 20 min deep work → 5 min review. Remove friction: close tabs, phone away.</p><h3>Why it works</h3><p>Short, bounded sessions lower the activation energy to start.</p><blockquote>Action precedes motivation — start messy.</blockquote>`,
    articleSections: [{ heading: "The 30-minute protocol", level: 2, html: "" }, { heading: "Why it works", level: 3, html: "" }],
    quiz: { id: "q8", title: "Focus Quiz", passingScore: 60, timeLimitMinutes: 5, questionCount: 5, difficulty: "easy", questions: [
      { id: "q8q1", questionText: "How long is the deep-work block?", questionType: "mcq", options: ["5 min", "20 min", "60 min", "2 hrs"], correctAnswer: "20 min", explanation: "20 minutes of focused work.", difficulty: "easy" },
      { id: "q8q2", questionText: "You should keep your phone close.", questionType: "true_false", options: ["True", "False"], correctAnswer: "False", explanation: "Remove friction — phone away.", difficulty: "easy" },
      { id: "q8q3", questionText: "Action precedes motivation.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Starting creates momentum.", difficulty: "easy" },
      { id: "q8q4", questionText: "The plan step lasts...", questionType: "mcq", options: ["1 min", "5 min", "20 min", "30 min"], correctAnswer: "5 min", explanation: "5 minutes to plan.", difficulty: "easy" },
      { id: "q8q5", questionText: "Review step is for...", questionType: "mcq", options: ["Scrolling", "Reflecting on output", "Sleeping", "Eating"], correctAnswer: "Reflecting on output", explanation: "Review what you produced.", difficulty: "easy" },
    ] },
    resources: [{ id: "r9", title: "Habit Tracker (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 150000, downloadCount: 18900 }],
    references: [{ id: "ref9", title: "Deep Work by Cal Newport", url: "https://www.calnewport.com/books/deep-work/", sourceType: "book" }],
    aiSummary: "Dr. Neha's 30-minute focus protocol: 5 min plan, 20 min deep work, 5 min review. Remove friction, start messy, and let action create motivation. Includes a guided audio session and habit tracker.",
    flashcards: [{ id: "f11", front: "Deep work block length?", back: "20 minutes" }],
    comments: [comment("cm10", "p8", "u4", "The guided audio is my new morning ritual.", 11, "2024-11-23T09:00:00Z")],
    relatedSlugs: ["how-brain-forms-memories", "home-workout-no-equipment"],
  },
  {
    id: "p9",
    creatorId: "u3",
    categoryId: "c4",
    title: "System Design Basics: Designing a URL Shortener",
    slug: "system-design-basics",
    description: "Your first system design interview question, explained simply — video, diagram, and quiz.",
    thumbnailUrl: U("1551288049-bebda4e38f71"),
    contentTypes: ["video", "article", "quiz", "pdf"],
    contentTypesPrimary: "video",
    tags: ["system-design", "interview", "backend", "career"],
    difficulty: "beginner",
    estimatedMinutes: 38,
    totalViews: 67800,
    totalCompletions: 33900,
    totalSaves: 24100,
    totalLikes: 16700,
    avgQuizScore: 73,
    contentQualityScore: 91,
    isFeatured: false,
    isTrending: false,
    publishedAt: "2024-11-05T09:00:00Z",
    creator: userById("u3"),
    category: CATEGORIES[3],
    video: { id: "m9", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1551288049-bebda4e38f71"), durationSeconds: 1600, isPrimary: true },
    images: [{ id: "i10", mediaType: "image", url: U("1460925895917-afdab827c52f"), thumbnailUrl: U("1460925895917-afdab827c52f"), caption: "Architecture diagram" }],
    pdf: { id: "pdf9", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>Requirements</h2><p>Given a long URL, return a short one. Must scale to billions of redirects.</p><h3>Encoding</h3><p>Store a counter, base62-encode the ID. e.g. 1000 → "Gc".</p><blockquote>Cache hot URLs in Redis to cut database load.</blockquote>`,
    articleSections: [{ heading: "Requirements", level: 2, html: "" }, { heading: "Encoding", level: 3, html: "" }],
    quiz: { id: "q9", title: "System Design Quiz", passingScore: 60, timeLimitMinutes: 7, questionCount: 5, difficulty: "easy", questions: [
      { id: "q9q1", questionText: "A URL shortener maps long URLs to...", questionType: "mcq", options: ["Images", "Short codes", "Videos", "PDFs"], correctAnswer: "Short codes", explanation: "It returns a short code.", difficulty: "easy" },
      { id: "q9q2", questionText: "Base62 encoding is used to...", questionType: "mcq", options: ["Encrypt", "Shorten IDs", "Compress", "Cache"], correctAnswer: "Shorten IDs", explanation: "Base62 makes IDs short.", difficulty: "easy" },
      { id: "q9q3", questionText: "Redis is used for caching.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Caching hot URLs reduces DB load.", difficulty: "easy" },
      { id: "q9q4", questionText: "We need a database to persist mappings.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Persistence is required.", difficulty: "easy" },
      { id: "q9q5", questionText: "Scalability means...", questionType: "mcq", options: ["Pretty UI", "Handling growth", "Fast code", "Less memory"], correctAnswer: "Handling growth", explanation: "Scale to more load.", difficulty: "easy" },
    ] },
    resources: [{ id: "r10", title: "System Design Template (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 220000, downloadCount: 17400 }],
    references: [{ id: "ref10", title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", sourceType: "website" }],
    aiSummary: "Raj walks through designing a URL shortener for billions of redirects: requirements, base62 encoding of a counter, and Redis caching. A great first system-design interview question, with a diagram and quiz.",
    flashcards: [{ id: "f12", front: "Why Redis here?", back: "Cache hot URLs" }],
    comments: [comment("cm11", "p9", "u1", "Perfect difficulty for a first-timer. Nice.", 13, "2024-11-06T09:00:00Z")],
    relatedSlugs: ["react-from-scratch", "python-absolute-beginners"],
  },
  {
    id: "p10",
    creatorId: "u4",
    categoryId: "c7",
    title: "Nutrition Basics: Build a Plate That Actually Fuels You",
    slug: "nutrition-basics",
    description: "Macros, portions, and a 7-day meal framework. Video + downloadable planner + quiz.",
    thumbnailUrl: U("1490645935967-10de6ba17061"),
    contentTypes: ["video", "article", "quiz", "pdf", "audio"],
    contentTypesPrimary: "video",
    tags: ["nutrition", "health", "food", "beginner"],
    difficulty: "beginner",
    estimatedMinutes: 24,
    totalViews: 92100,
    totalCompletions: 55800,
    totalSaves: 33400,
    totalLikes: 21700,
    avgQuizScore: 84,
    contentQualityScore: 92,
    isFeatured: true,
    isTrending: false,
    publishedAt: "2024-10-12T09:00:00Z",
    creator: userById("u4"),
    category: CATEGORIES[6],
    video: { id: "m10", mediaType: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnailUrl: U("1490645935967-10de6ba17061"), durationSeconds: 1000, isPrimary: true },
    images: [{ id: "i11", mediaType: "image", url: U("1504674900247-0877df9cc836"), thumbnailUrl: U("1504674900247-0877df9cc836"), caption: "Balanced plate" }],
    audio: { id: "a10", mediaType: "audio", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", thumbnailUrl: U("1490645935967-10de6ba17061"), durationSeconds: 950 },
    pdf: { id: "pdf10", mediaType: "pdf", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", thumbnailUrl: U("1532012197267-da84d127e765") },
    articleHtml: `<h2>The balanced plate</h2><p>½ vegetables, ¼ protein, ¼ whole grains. Add healthy fats.</p><h3>Protein per meal</h3><p>Aim for a palm-sized portion of protein each meal to stay full.</p><blockquote>Hydration is nutrition too — aim for 2–3L water/day.</blockquote>`,
    articleSections: [{ heading: "The balanced plate", level: 2, html: "" }, { heading: "Protein per meal", level: 3, html: "" }],
    quiz: { id: "q10", title: "Nutrition Quiz", passingScore: 60, timeLimitMinutes: 6, questionCount: 5, difficulty: "easy", questions: [
      { id: "q10q1", questionText: "What fills half your plate?", questionType: "mcq", options: ["Protein", "Vegetables", "Grains", "Fats"], correctAnswer: "Vegetables", explanation: "Half the plate is vegetables.", difficulty: "easy" },
      { id: "q10q2", questionText: "Protein portion size ≈", questionType: "mcq", options: ["Fingertip", "Palm", "Fist", "Plate"], correctAnswer: "Palm", explanation: "A palm-sized protein serving.", difficulty: "easy" },
      { id: "q10q3", questionText: "Water is part of nutrition.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "Hydration matters.", difficulty: "easy" },
      { id: "q10q4", questionText: "Whole grains are better than refined.", questionType: "true_false", options: ["True", "False"], correctAnswer: "True", explanation: "More fiber and nutrients.", difficulty: "easy" },
      { id: "q10q5", questionText: "Healthy fats should be...", questionType: "mcq", options: ["Avoided", "Included", "Only at dinner", "Banned"], correctAnswer: "Included", explanation: "Include healthy fats.", difficulty: "easy" },
    ] },
    resources: [{ id: "r11", title: "7-Day Meal Planner (PDF)", fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", fileType: "pdf", fileSizeBytes: 190000, downloadCount: 27800 }],
    references: [{ id: "ref11", title: "MyPlate (USDA)", url: "https://www.myplate.gov/", sourceType: "website" }],
    aiSummary: "Sara's nutrition basics: build a balanced plate (½ veg, ¼ protein, ¼ whole grains + healthy fats), aim for palm-sized protein, and stay hydrated. Includes a 7-day meal planner and quiz with an 84% average score.",
    flashcards: [{ id: "f13", front: "Plate split?", back: "½ veg, ¼ protein, ¼ grains" }],
    comments: [comment("cm12", "p10", "u5", "Practical and not preachy. Bookmarked.", 9, "2024-10-13T09:00:00Z")],
    relatedSlugs: ["home-workout-no-equipment", "deep-focus"],
  },
];

export const POST_BY_SLUG = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

export const COMMUNITIES: Community[] = [
  { id: "co1", name: "Python India", slug: "python-india", description: "The largest Python learning community in India. Daily problems, code reviews, and career help.", categoryId: "c1", coverUrl: U("1518770660439-4636190af475"), memberCount: 184230, postCount: 3420, isPublic: true, creatorName: "Aravind Menon", tags: ["python", "coding", "jobs"] },
  { id: "co2", name: "UPSC Aspirants", slug: "upsc-aspirants", description: "Daily polity, history & current affairs. Peer study groups and mock tests.", categoryId: "c13", coverUrl: U("1454165804606-c3d57bc86b40"), memberCount: 211000, postCount: 5210, isPublic: true, creatorName: "Vikram Singh", tags: ["upsc", "polity", "history"] },
  { id: "co3", name: "Fit at Home", slug: "fit-at-home", description: "No-gym fitness, nutrition and habit science. Share your progress!", categoryId: "c8", coverUrl: U("1571019613454-1cb2f99b2d8b"), memberCount: 134500, postCount: 2890, isPublic: true, creatorName: "Sara Kapoor", tags: ["fitness", "nutrition"] },
  { id: "co4", name: "Design Geeks", slug: "design-geeks", description: "UX, design systems and Figma tips from working designers.", categoryId: "c21", coverUrl: U("1553877522-43269d4ea984"), memberCount: 58900, postCount: 1450, isPublic: true, creatorName: "Kai Verma", tags: ["design", "ux", "figma"] },
];

export const TOPIC_MAPS: TopicMap[] = [
  { id: "t1", slug: "python-learning-path", title: "Python Learning Path", description: "From zero to building real projects — a curated sequence of knowledge posts.", creatorName: "Aravind Menon", postSlugs: ["python-absolute-beginners", "ml-intuition", "system-design-basics"], isPublic: true },
  { id: "t2", slug: "brain-and-learning", title: "How We Learn", description: "The science of memory, focus and effective study.", creatorName: "Dr. Neha Sharma", postSlugs: ["how-brain-forms-memories", "deep-focus", "nutrition-basics"], isPublic: true },
  { id: "t3", slug: "healthy-you", title: "Healthy You", description: "Move better, eat smarter, focus deeper.", creatorName: "Sara Kapoor", postSlugs: ["home-workout-no-equipment", "nutrition-basics", "deep-focus"], isPublic: true },
];

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "follow", title: "New follower", body: "Dr. Neha Sharma started following you", link: "/creator/dr.neha", isRead: false, createdAt: "2024-11-25T08:00:00Z" },
  { id: "n2", type: "like", title: "Your post got love", body: "Sara Kapoor and 231 others liked Python for Absolute Beginners", link: "/post/python-absolute-beginners", isRead: false, createdAt: "2024-11-25T07:30:00Z" },
  { id: "n3", type: "comment", title: "New comment", body: "Raj Patel replied on your quiz discussion", link: "/post/react-from-scratch", isRead: false, createdAt: "2024-11-24T19:00:00Z" },
  { id: "n4", type: "streak", title: "🔥 5-day streak!", body: "Keep it going — you're in the top 10% of learners today", link: "/dashboard", isRead: true, createdAt: "2024-11-24T06:00:00Z" },
  { id: "n5", type: "quiz_result", title: "Quiz passed 🎉", body: "You scored 100% on How Your Brain Forms Memories", link: "/post/how-brain-forms-memories", isRead: true, createdAt: "2024-11-23T12:00:00Z" },
  { id: "n6", type: "payment", title: "Payout sent", body: "₹12,450 earned this month was transferred to your bank", link: "/creator/dashboard", isRead: true, createdAt: "2024-11-22T10:00:00Z" },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a1", type: "first_post", label: "First Steps", description: "Completed your first knowledge post", icon: "🌟", earnedAt: "2024-09-02T10:00:00Z" },
  { id: "a2", type: "quiz_master", label: "Quiz Master", description: "Scored 100% on 3 quizzes", icon: "🧠", earnedAt: "2024-11-23T12:00:00Z" },
  { id: "a3", type: "streak_7", label: "Week Warrior", description: "Maintained a 7-day learning streak", icon: "🔥", earnedAt: "2024-11-20T06:00:00Z" },
  { id: "a4", type: "completed_10", label: "Knowledge Seeker", description: "Completed 10 knowledge posts", icon: "📚", earnedAt: "2024-11-24T18:00:00Z" },
  { id: "a5", type: "creator_1k", label: "Rising Creator", description: "Reached 1,000 followers", icon: "🚀", earnedAt: "2024-10-01T09:00:00Z" },
];

export const CONVERSATIONS: Conversation[] = [
  {
    id: "cv1", name: "Aravind Menon", avatar: A(12), lastMessage: "Just dropped a new Python post, check it out!", lastMessageAt: "2024-11-25T08:30:00Z", unread: 2, online: true,
    messages: [
      { id: "m1", senderId: "u1", senderName: "Aravind Menon", content: "Hey! Loved your comment on the ML post 🔥", createdAt: "2024-11-25T08:00:00Z", isRead: true },
      { id: "m2", senderId: "me", senderName: "You", content: "Thanks! The intuition-first approach is genius.", createdAt: "2024-11-25T08:10:00Z", isRead: true },
      { id: "m3", senderId: "u1", senderName: "Aravind Menon", content: "Just dropped a new Python post, check it out!", createdAt: "2024-11-25T08:30:00Z", isRead: false },
    ],
  },
  {
    id: "cv2", name: "Sara Kapoor", avatar: A(5), lastMessage: "Did you try the 15-min workout?", lastMessageAt: "2024-11-24T20:00:00Z", unread: 0, online: false,
    messages: [
      { id: "m4", senderId: "u4", senderName: "Sara Kapoor", content: "Did you try the 15-min workout?", createdAt: "2024-11-24T20:00:00Z", isRead: true },
      { id: "m5", senderId: "me", senderName: "You", content: "Yes! Did it twice this week 💪", createdAt: "2024-11-24T20:30:00Z", isRead: true },
    ],
  },
  { id: "cv3", name: "Design Geeks", avatar: "", lastMessage: "Kai: new Figma kit is in the resources tab", lastMessageAt: "2024-11-24T14:00:00Z", unread: 1, online: false,
    messages: [{ id: "m6", senderId: "u6", senderName: "Kai Verma", content: "new Figma kit is in the resources tab", createdAt: "2024-11-24T14:00:00Z", isRead: false }] },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, id: "u5", name: "Vikram Singh", avatar: A(60), xp: 98200, streak: 8 },
  { rank: 2, id: "u1", name: "Aravind Menon", avatar: A(12), xp: 87400, streak: 47 },
  { rank: 3, id: "u4", name: "Sara Kapoor", avatar: A(5), xp: 76100, streak: 63 },
  { rank: 4, id: "u2", name: "Dr. Neha Sharma", avatar: A(45), xp: 64200, streak: 21 },
  { rank: 5, id: "u3", name: "Raj Patel", avatar: A(33), xp: 51900, streak: 12 },
  { rank: 6, id: "me", name: "You", avatar: A(8), xp: 3240, streak: 5 },
];

export const ADMIN_REPORTS: ReportItem[] = [
  { id: "rp1", targetType: "post", targetTitle: "Suspicious crypto giveaway post", reporterName: "Raj Patel", reason: "spam", description: "Promotes a scam airdrop in the comments.", status: "pending", createdAt: "2024-11-25T05:00:00Z" },
  { id: "rp2", targetType: "comment", targetTitle: "Harassing comment on Fitness post", reporterName: "Sara Kapoor", reason: "harassment", description: "Personal attack on the creator.", status: "pending", createdAt: "2024-11-24T22:00:00Z" },
  { id: "rp3", targetType: "post", targetTitle: "Misinformation about vaccines", reporterName: "Dr. Neha Sharma", reason: "misinformation", description: "Medically incorrect claims without sources.", status: "reviewed", createdAt: "2024-11-23T10:00:00Z" },
  { id: "rp4", targetType: "user", targetTitle: "Repeat copyright violator", reporterName: "Kai Verma", reason: "copyright", description: "Re-uploading paid courses.", status: "pending", createdAt: "2024-11-22T15:00:00Z" },
];

export const ADMIN_ORDERS: OrderItem[] = [
  { id: "o1", buyerName: "Priya Nair", productTitle: "Pro Plan (monthly)", amountCents: 29900, currency: "INR", status: "completed", createdAt: "2024-11-25T09:00:00Z" },
  { id: "o2", buyerName: "Arjun Rao", productTitle: "Python Masterclass", amountCents: 149900, currency: "INR", status: "completed", createdAt: "2024-11-25T08:00:00Z" },
  { id: "o3", buyerName: "Meera Iyer", productTitle: "Pro Plan (monthly)", amountCents: 29900, currency: "INR", status: "refunded", createdAt: "2024-11-24T20:00:00Z" },
  { id: "o4", buyerName: "Karan Mehta", productTitle: "Enterprise Plan", amountCents: 99900, currency: "INR", status: "completed", createdAt: "2024-11-24T11:00:00Z" },
  { id: "o5", buyerName: "Anita Das", productTitle: "Design Systems eBook", amountCents: 49900, currency: "INR", status: "failed", createdAt: "2024-11-23T18:00:00Z" },
];

export const ADMIN_PAYOUTS: PayoutItem[] = [
  { id: "pa1", creatorName: "Aravind Menon", amountCents: 124500, feeCents: 18675, netCents: 105825, status: "paid", periodStart: "2024-11-01", periodEnd: "2024-11-30" },
  { id: "pa2", creatorName: "Vikram Singh", amountCents: 98200, feeCents: 14730, netCents: 83470, status: "paid", periodStart: "2024-11-01", periodEnd: "2024-11-30" },
  { id: "pa3", creatorName: "Sara Kapoor", amountCents: 76100, feeCents: 11415, netCents: 64685, status: "pending", periodStart: "2024-11-01", periodEnd: "2024-11-30" },
  { id: "pa4", creatorName: "Dr. Neha Sharma", amountCents: 54200, feeCents: 8130, netCents: 46070, status: "pending", periodStart: "2024-11-01", periodEnd: "2024-11-30" },
];

// ---------- STORIES (Instagram-style knowledge bursts) ----------
export interface StoryItem {
  id: string;
  kind: "tip" | "quiz" | "milestone" | "quote";
  bg: string; // gradient css
  title: string;
  body: string;
  cta?: { label: string; to: string };
}
export interface StoryReel {
  id: string;
  userId: string;
  seen: boolean;
  items: StoryItem[];
}

const grad = (a: string, b: string) => `linear-gradient(150deg, ${a}, ${b})`;

export const STORIES: StoryReel[] = [
  {
    id: "s0", userId: "me", seen: false,
    items: [
      { id: "s0a", kind: "milestone", bg: grad("#6C3CE1", "#F59E0B"), title: "🔥 5-day streak!", body: "You're in the top 10% of learners today. Keep the fire alive.", cta: { label: "Open dashboard", to: "/dashboard" } },
    ],
  },
  {
    id: "s1", userId: "u1", seen: false,
    items: [
      { id: "s1a", kind: "tip", bg: grad("#5a2fc4", "#8b63ea"), title: "Python tip of the day", body: "Use list comprehensions: [x*2 for x in nums] is faster and cleaner than a for-loop.", cta: { label: "Learn Python", to: "/post/python-absolute-beginners" } },
      { id: "s1b", kind: "quote", bg: grad("#8b63ea", "#6C3CE1"), title: "“Code is read more often than it is written.”", body: "— Guido van Rossum" },
    ],
  },
  {
    id: "s2", userId: "u2", seen: false,
    items: [
      { id: "s2a", kind: "quiz", bg: grad("#0ea5a0", "#10B981"), title: "Quick brain quiz 🧠", body: "What consolidates memories overnight?", cta: { label: "Take the full quiz", to: "/post/how-brain-forms-memories" } },
    ],
  },
  {
    id: "s3", userId: "u4", seen: true,
    items: [
      { id: "s3a", kind: "tip", bg: grad("#f97316", "#F59E0B"), title: "Fitness reminder 💪", body: "Form over speed — one slow, perfect rep beats ten sloppy ones.", cta: { label: "15-min workout", to: "/post/home-workout-no-equipment" } },
    ],
  },
  {
    id: "s4", userId: "u5", seen: true,
    items: [
      { id: "s4a", kind: "quote", bg: grad("#334155", "#6C3CE1"), title: "UPSC daily", body: "A Bill becomes law only after the President's assent. (Articles 107–108)", cta: { label: "Read polity post", to: "/post/indian-polity-bills" } },
    ],
  },
  {
    id: "s5", userId: "u3", seen: true,
    items: [
      { id: "s5a", kind: "tip", bg: grad("#2563eb", "#8b63ea"), title: "React tip", body: "Lift state up only as far as it needs to go — no higher.", cta: { label: "Learn React", to: "/post/react-from-scratch" } },
    ],
  },
  {
    id: "s6", userId: "u6", seen: true,
    items: [
      { id: "s6a", kind: "tip", bg: grad("#db2777", "#F59E0B"), title: "Design nugget 🎨", body: "Consistency is a feature. Start every design system with tokens.", cta: { label: "Design Systems 101", to: "/post/design-systems" } },
    ],
  },
];

// ---------- SOCIAL ACTIVITY FEED (who's doing what) ----------
export interface ActivityItem {
  id: string;
  userId: string;
  action: "completed" | "liked" | "followed" | "published" | "achieved" | "commented";
  targetSlug?: string;
  targetName?: string;
  createdAt: string;
}
export const ACTIVITY: ActivityItem[] = [
  { id: "ac1", userId: "u2", action: "completed", targetSlug: "python-absolute-beginners", createdAt: "2024-11-25T08:40:00Z" },
  { id: "ac2", userId: "u3", action: "published", targetSlug: "react-from-scratch", createdAt: "2024-11-25T08:20:00Z" },
  { id: "ac3", userId: "u4", action: "achieved", targetName: "Week Warrior 🔥", createdAt: "2024-11-25T07:55:00Z" },
  { id: "ac4", userId: "u1", action: "liked", targetSlug: "how-brain-forms-memories", createdAt: "2024-11-25T07:30:00Z" },
  { id: "ac5", userId: "u5", action: "commented", targetSlug: "how-brain-forms-memories", createdAt: "2024-11-25T07:10:00Z" },
  { id: "ac6", userId: "u6", action: "followed", targetName: "Aravind Menon", createdAt: "2024-11-25T06:50:00Z" },
  { id: "ac7", userId: "u4", action: "completed", targetSlug: "nutrition-basics", createdAt: "2024-11-25T06:20:00Z" },
  { id: "ac8", userId: "u2", action: "liked", targetSlug: "ml-intuition", createdAt: "2024-11-25T05:40:00Z" },
];

export const userById2 = (id: string) => USERS.find((u) => u.id === id)!;

export const RANKING_WEIGHTS: RankingWeight[] = [
  { key: "completion", label: "Completion rate", weight: 0.3 },
  { key: "save", label: "Save rate", weight: 0.2 },
  { key: "quiz", label: "Quiz performance", weight: 0.2 },
  { key: "interest", label: "Interest match", weight: 0.15 },
  { key: "engagement", label: "Engagement quality", weight: 0.1 },
  { key: "reputation", label: "Creator reputation", weight: 0.05 },
];

// derived helpers used by the feed/ranking demo
export function rankedPosts(limit = 12): Post[] {
  return [...POSTS]
    .map((p) => {
      const completionRate = p.totalCompletions / Math.max(p.totalViews, 1);
      const saveRate = p.totalSaves / Math.max(p.totalViews, 1);
      const score =
        0.3 * completionRate +
        0.2 * saveRate +
        0.2 * (p.avgQuizScore / 100) +
        0.15 * (p.isTrending ? 1 : 0.4) +
        0.1 * (p.totalLikes / Math.max(p.totalViews, 1)) +
        0.05 * Math.min(p.creator.followerCount / 200000, 1);
      return { ...p, _score: score } as Post & { _score: number };
    })
    .sort((a, b) => (b as any)._score - (a as any)._score)
    .slice(0, limit);
}

export const formatNumber = (n: number): string => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
};

export const formatBytes = (b: number): string => {
  if (b >= 1_000_000) return (b / 1_000_000).toFixed(1) + " MB";
  if (b >= 1_000) return (b / 1_000).toFixed(0) + " KB";
  return b + " B";
};

export const timeAgo = (iso: string): string => {
  const d = new Date(iso).getTime();
  const diff = Date.now() - d;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
};

export const formatDuration = (s?: number): string => {
  if (!s) return "0:00";
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

// ---------- INITIAL PAYMENT & MONETIZATION DATA ----------
export const DEFAULT_PAYMENT_SETTINGS: PaymentSettings = {
  upiId: "shivamchauhangurjar-1@okicici",
  razorpayKeyId: "rzp_test_IGRAPH_2026",
  razorpaySecret: "secret_key_igraph_2026_prod",
  paymentMode: "manual_upi",
};

export const INITIAL_PAYMENT_VERIFICATIONS: PaymentVerification[] = [
  {
    id: "pv-1",
    userId: "u3",
    userName: "Raj Patel",
    userEmail: "raj.patel@example.com",
    planId: "creator",
    period: "yearly",
    amount: 2999,
    utrTransactionId: "432198765432",
    upiIdUsed: "rajpatel@okaxis",
    screenshotName: "upi_receipt_raj_2999.png",
    status: "pending",
    submittedAt: "2026-01-15T10:30:00Z",
  },
  {
    id: "pv-2",
    userId: "u6",
    userName: "Kai Verma",
    userEmail: "kai.design@example.com",
    planId: "creator",
    period: "monthly",
    amount: 299,
    utrTransactionId: "432198769999",
    upiIdUsed: "kaiverma@okhdfcbank",
    screenshotName: "gpay_screen_kai.jpg",
    status: "approved",
    submittedAt: "2026-01-14T14:15:00Z",
    verifiedAt: "2026-01-14T15:00:00Z",
  },
  {
    id: "pv-3",
    userId: "u4",
    userName: "Sara Kapoor",
    userEmail: "sara.fit@example.com",
    planId: "organization",
    period: "yearly",
    amount: 9999,
    utrTransactionId: "432100001111",
    upiIdUsed: "sarakapoor@paytm",
    screenshotName: "phonepe_org_9999.png",
    status: "pending",
    submittedAt: "2026-01-15T11:45:00Z",
  },
];

export const INITIAL_MEMBERSHIP_HISTORY: MembershipHistoryItem[] = [
  {
    id: "mh-1",
    userId: "u1",
    userName: "Aravind Menon",
    action: "upgraded",
    planBefore: "learner",
    planAfter: "creator",
    amount: 2999,
    paymentMode: "Manual UPI",
    timestamp: "2025-11-01T09:00:00Z",
  },
  {
    id: "mh-2",
    userId: "u5",
    userName: "Vikram Singh",
    action: "activated",
    planBefore: "creator",
    planAfter: "organization",
    amount: 9999,
    paymentMode: "Razorpay Checkout",
    timestamp: "2025-12-10T12:00:00Z",
  },
  {
    id: "mh-3",
    userId: "u2",
    userName: "Dr. Neha Sharma",
    action: "renewed",
    planBefore: "creator",
    planAfter: "creator",
    amount: 299,
    paymentMode: "Manual UPI",
    timestamp: "2026-01-01T08:30:00Z",
  },
];

export const INITIAL_CREATOR_WALLET: CreatorWallet = {
  creatorId: "me",
  creatorName: "You (Admin Creator)",
  availableBalance: 42500,
  pendingBalance: 12450,
  totalEarned: 184500,
  revenueSharePct: 85,
  recentTransactions: [
    { id: "tx-101", description: "Pro Plan Subscription Share — Priya Nair", amount: 254, type: "credit", date: "2026-01-15" },
    { id: "tx-102", description: "Python Masterclass Course Sale — Arjun Rao", amount: 1274, type: "credit", date: "2026-01-14" },
    { id: "tx-103", description: "Monthly Stripe Connect Bank Wire Payout", amount: 35000, type: "payout", date: "2026-01-01" },
    { id: "tx-104", description: "Pro Plan Subscription Share — Karan Mehta", amount: 254, type: "credit", date: "2025-12-28" },
  ],
};

export const INITIAL_INVOICES: InvoiceItem[] = [
  {
    invoiceId: "INV-2026-0089",
    date: "15 Jan 2026",
    userName: "You",
    planName: "Creator Plan (क्रिएटर)",
    period: "Yearly (वार्षिक)",
    amount: 2542,
    gstAmount: 457,
    totalAmount: 2999,
    paymentMode: "Manual UPI (shivamchauhangurjar-1@okicici)",
    transactionRef: "UTR-889977665544",
    status: "paid",
  },
  {
    invoiceId: "INV-2025-1142",
    date: "15 Dec 2025",
    userName: "You",
    planName: "Creator Plan (क्रिएटर)",
    period: "Monthly (मासिक)",
    amount: 253,
    gstAmount: 46,
    totalAmount: 299,
    paymentMode: "Manual UPI",
    transactionRef: "UTR-554433221100",
    status: "paid",
  },
];
