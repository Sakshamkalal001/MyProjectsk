export type BlogPost = {
  slug: string;
  title: string;
  category: "Web development" | "Portfolio" | "Programming";
  summary: string;
  readMinutes: number;
  label: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const posts: BlogPost[] = [
  {
    slug: "html-css-javascript-explained",
    title: "HTML, CSS and JavaScript: How They Work Together",
    category: "Web development",
    summary: "A beginner-friendly look at the three building blocks of an interactive website.",
    readMinutes: 2,
    label: "HTML + CSS + JS",
    sections: [
      {
        heading: "Three complementary roles",
        paragraphs: [
          "HTML gives a page its structure. Headings, paragraphs, links and buttons describe what the content means. A well-structured page is easier for browsers and assistive technologies to interpret.",
          "CSS controls presentation. It sets colors, spacing, typography and layouts. Media queries and flexible layouts help a page adapt to different screen sizes.",
          "JavaScript adds behavior. It can respond to a button click, update text or show a menu without requiring a full page reload.",
        ],
      },
      {
        heading: "Putting them together",
        paragraphs: [
          "Consider a navigation menu on a phone. HTML provides the links and menu button, CSS arranges them for a small screen, and JavaScript can open or close the menu when the button is pressed.",
          "Learning these roles together makes it easier to understand how a complete interface works. Start with clear content, add a responsive layout, then introduce interaction where it helps visitors.",
        ],
      },
    ],
  },
  {
    slug: "building-my-portfolio",
    title: "Building My Portfolio with Next.js",
    category: "Portfolio",
    summary: "The ideas and tools behind this portfolio, from reusable components to responsive pages.",
    readMinutes: 2,
    label: "NEXT.JS",
    sections: [
      {
        heading: "A place for my learning journey",
        paragraphs: [
          "This portfolio brings together my education, technical skills and course certificates. The goal is to give visitors a clear picture of what I am learning and where to find my work.",
          "I built the site with Next.js and TypeScript. The App Router organizes pages by their paths, while reusable components keep navigation, cards and section headings consistent.",
        ],
      },
      {
        heading: "Designing for different screens",
        paragraphs: [
          "Tailwind CSS helps define responsive layouts and shared visual styles. The navigation adapts to smaller screens, and the site supports light and dark themes.",
          "Framer Motion adds subtle transitions to parts of the experience. Keeping motion restrained lets the content remain the focus. The project is hosted on GitHub and deployed through Vercel.",
        ],
      },
    ],
  },
  {
    slug: "css-responsive-layouts",
    title: "Getting Started with Responsive CSS",
    category: "Web development",
    summary: "Practical concepts for layouts that feel at home on phones, tablets and desktops.",
    readMinutes: 2,
    label: "CSS",
    sections: [
      {
        heading: "Start with flexible layouts",
        paragraphs: [
          "A responsive layout adjusts to the space available. Instead of assigning every element a fixed width, use flexible sizes, maximum widths and spacing that leaves room for content.",
          "Flexbox is useful for arranging items along a row or column. CSS Grid is helpful when content needs rows and columns, such as a collection of project cards.",
        ],
      },
      {
        heading: "Test the content, too",
        paragraphs: [
          "A layout that looks good at one width can become cramped when a heading wraps or a button label grows. Check narrow and wide screens and make sure text remains readable.",
          "Media queries can change the layout when the content needs more space. A single-column card list on a phone can become a multi-column grid on a wider screen.",
        ],
      },
    ],
  },
  {
    slug: "c-and-cpp-learning-foundations",
    title: "Learning the Foundations of C and C++",
    category: "Programming",
    summary: "A reflection on programming fundamentals and the concepts worth practicing first.",
    readMinutes: 2,
    label: "C / C++",
    sections: [
      {
        heading: "Practice the fundamentals",
        paragraphs: [
          "C and C++ both provide a useful way to practice variables, conditions, loops and functions. Small programs make it easier to see how input moves through each step of a solution.",
          "A good starting exercise is to calculate the average of a list of numbers. Break the task into reading values, adding them and displaying the result.",
        ],
      },
      {
        heading: "Explore new concepts gradually",
        paragraphs: [
          "C++ also offers classes and other tools for organizing larger programs. Learning how a class groups data and behavior builds on the same function and data concepts.",
          "I find it helpful to focus on one concept at a time, write a small example and explain the result in my own words. Consistent practice makes the next topic easier to approach.",
        ],
      },
    ],
  },
];
