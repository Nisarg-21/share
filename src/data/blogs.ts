export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  tag: string;
  coverImage: string;
  readingTime?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "lorem-ipsum-dolor-sit-amet-article-one",
    title: "Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing",
    date: "2025-10-15",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi.",
    content: `## Lorem Ipsum Dolor Sit Amet

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

### Subtitle: Curabitur Sodales Ligula

Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.

- Lorem ipsum dolor sit amet, consectetur adipiscing elit.
- Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
- Ut enim ad minim veniam, quis nostrud exercitation ullamco.
- Duis aute irure dolor in reprehenderit in voluptate velit esse.

> "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam."

### Subtitle: Consectetur Adipiscing Elit

Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in, pharetra a, ultricies in, diam. Sed arcu. Cras consequat. Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.

1. Lorem primis in faucibus orci luctus et ultrices posuere cubilia Curae.
2. Suspendisse sollicitudin velit sed leo.
3. Ut pharetra augue nec augue. Nam elit agna, endrerit sit amet, tincidunt ac, viverra sed, nulla.

Donec porta diam eu massa. Quisque diam lorem, interdum vitae, dapibus ac, scelerisque vitae, pede. Donec eget tellus non erat lacinia fermentum. Donec in velit vel ipsum auctor pulvinar.`,
    author: {
      name: "Lorem Author Name",
      role: "Lorem Research Lead",
      avatar: "/images/memes/chill-guy.jpg"
    },
    tag: "Analysis",
    coverImage: "/images/memes/chill-guy.jpg",
    readingTime: "4 min read"
  },
  {
    id: "blog-2",
    slug: "lorem-sed-do-eiusmod-tempor-article-two",
    title: "Sed Do Eiusmod Tempor Incididunt Ut Labore",
    date: "2025-09-28",
    excerpt: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.",
    content: `## Sed Do Eiusmod Tempor

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

### Analytical Overview

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci. Aenean nec lorem. In porttitor. Donec laoreet nonummy augue.

- Point 1: Lorem ipsum dolor sit amet
- Point 2: Consectetur adipiscing elit
- Point 3: Sed do eiusmod tempor incididunt

Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet, aliquam vel, ullamcorper sit amet, ligula.`,
    author: {
      name: "Lorem Author Two",
      role: "Lorem Editor",
      avatar: "/images/memes/mewing-cat.jpg"
    },
    tag: "Insights",
    coverImage: "/images/memes/mewing-cat.jpg",
    readingTime: "3 min read"
  },
  {
    id: "blog-3",
    slug: "lorem-quis-nostrud-exercitation-article-three",
    title: "Quis Nostrud Exercitation Ullamco Laboris Nisi",
    date: "2025-08-14",
    excerpt: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur sodales.",
    content: `## Quis Nostrud Exercitation

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

### Framework & Methodology

Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.

Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero.`,
    author: {
      name: "Lorem Author Three",
      role: "Lorem Columnist",
      avatar: "/images/memes/pedro-raccoon.jpg"
    },
    tag: "Tutorial",
    coverImage: "/images/memes/pedro-raccoon.jpg",
    readingTime: "5 min read"
  }
];
