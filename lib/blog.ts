import { ComponentType } from 'react';
import type { Topic } from '@/lib/topics';
import WelcomeToBlog from '@/content/blog/welcome-to-my-blog';
import AIImpostorSyndrome from '@/content/blog/ai-imposter-syndrome';
import WhyRLCSRocks from '@/content/blog/why-rlcs-rocks';
import NewHavenLoveLetter from '@/content/blog/new-haven-love-letter';
import EmailCodingBestPractices from '@/content/blog/email-coding-best-practices-for-client-compatibility';
import MyExperienceProgrammingWithADHD from '@/content/blog/my-experience-programming-with-adhd';
import HealthcareComplianceBlogPost from '@/content/blog/heathcare-compliance';
import GoogleDarkPatterns2FAEcosystemTrap from '@/content/blog/google-dark-patterns-2fa-ecosystem-trap';
import LeetCodeInterviewsArePointless from '@/content/blog/leetcode-interviews-are-pointless';
import LifecycleMarketingProgramFromScratch from '@/content/blog/lifecycle-marketing-program-from-scratch';
import JobHuntingIsAFunnelProblem from '@/content/blog/job-hunting-is-a-funnel-problem';
import HowToBuildAJobHuntSystemWithClaudeCode from '@/content/blog/how-to-build-a-job-hunt-system-with-claude-code';
import HowIKeptWebinarRegistrationsFromWreckingOurCRM from '@/content/blog/how-i-kept-1900-webinar-registrations-from-wrecking-our-crm';
import IBuiltABotThatReviewsMySavedReels from '@/content/blog/i-built-a-bot-that-reviews-my-saved-reels';
import HowToMakeAPixelVersionOfYourPet from '@/content/blog/how-to-make-a-pixel-version-of-your-pet';
import IPutMyCatOnBothOfMyTvs from '@/content/blog/i-put-my-cat-on-both-of-my-tvs';

export interface BlogPost {
  slug: string;
  topic: Topic;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags?: string[];
  readingTime: number;
  content: ComponentType;
  draft?: boolean;
}

// This will store our blog posts - you can later move this to a CMS or markdown files
const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-make-a-pixel-version-of-your-pet',
    topic: 'ai',
    title: 'How to Make a Pixel Version of Your Pet',
    description:
      'Turn photos of your pet into a pixel pet that walks, naps, and likes being petted. Includes a free starter page and the prompts to paste in. You don\'t need to know how to code.',
    publishedAt: '2026-12-30',
    tags: ['Tutorial', 'Pixel Art', 'Claude', 'Side Projects'],
    readingTime: 5,
    content: HowToMakeAPixelVersionOfYourPet,
    draft: false,
  },
  {
    slug: 'i-put-my-cat-on-both-of-my-tvs',
    topic: 'ai',
    title: 'I Put a Pixel Version of My Cat on Both of My TVs',
    description:
      'Miso is a real cat. He\'s also a pixel cat with five rooms, a fishing pond, and strong opinions about birds, and he\'s in the same spot on every screen in my house.',
    publishedAt: '2026-12-30',
    tags: ['Claude Code', 'Home Server', 'Android TV', 'Pixel Art', 'Side Projects'],
    readingTime: 4,
    content: IPutMyCatOnBothOfMyTvs,
    draft: false,
  },
  {
    slug: 'how-i-kept-1900-webinar-registrations-from-wrecking-our-crm',
    topic: 'marketing',
    title: 'How I Kept 1,900 Webinar Registrations From Wrecking Our CRM',
    description:
      'The CRM dedup and fuzzy company-matching system behind 7 webinars and 1,900+ registrations, and why that unglamorous engineering is the real lifecycle marketing job.',
    publishedAt: '2026-08-10',
    tags: [
      'Marketing Technology',
      'Lifecycle Marketing',
      'Automation',
      'CRM',
      'Python',
      'AI-Assisted Development',
      'Career',
    ],
    readingTime: 8,
    content: HowIKeptWebinarRegistrationsFromWreckingOurCRM,
    draft: false,
  },
  {
    slug: 'how-to-build-a-job-hunt-system-with-claude-code',
    topic: 'ai',
    title: 'How to Build a Job Hunt System with Claude Code',
    description:
      'The follow-up to my job search automation post, written so non-technical readers can actually build one: the repo structure, the CLAUDE.md that holds the scoring rubric, the public ATS APIs that replace scraping, and a month of real usage data, run times, token costs, and which model to actually run it on.',
    publishedAt: '2026-07-08',
    tags: ['AI', 'Job Search', 'Automation', 'Claude Code', 'Career', 'Python', 'Technical', 'Tutorial'],
    readingTime: 20,
    content: HowToBuildAJobHuntSystemWithClaudeCode,
    draft: false,
  },
  {
    slug: 'job-hunting-is-a-funnel-problem',
    topic: 'ai',
    title: 'Job Hunting Is a Funnel Problem, So I Automated It',
    description:
      'I built an AI agent that checks 98 company job boards every morning, scores new roles against my resume with a rubric that is not allowed to flatter me, and writes me a digest before I wake up. How it works, and which parts I kept human.',
    publishedAt: '2026-07-06',
    tags: ['AI', 'Job Search', 'Automation', 'Claude Code', 'Career', 'Python', 'Technical'],
    readingTime: 9,
    content: JobHuntingIsAFunnelProblem,
    draft: false,
  },
  {
    slug: 'lifecycle-marketing-program-from-scratch',
    topic: 'marketing',
    title: 'How I Built a Lifecycle Marketing Program from Scratch',
    description:
      'Building a one-person marketing tech function: how I designed and shipped lifecycle infrastructure that manages 100,000 subscribers, routes leads across systems, and runs 187 campaigns without manual intervention.',
    publishedAt: '2026-05-05',
    tags: ['Marketing', 'Engineering', 'Automation', 'CRM', 'Lifecycle Marketing', 'B2B', 'Technical'],
    readingTime: 10,
    content: LifecycleMarketingProgramFromScratch,
    draft: false,
  },
  {
    slug: 'i-built-a-bot-that-reviews-my-saved-reels',
    topic: 'ai',
    title: 'I Built a Bot That Reviews the Reels I Save and Never Watch',
    description:
      'Every night, watch-later transcribes my saved reels, has Claude Code fact-check each tip against my PC, and posts a verdict. Read-only, free, open source.',
    publishedAt: '2026-11-24',
    tags: ['AI Automation', 'Claude Code', 'Python', 'Solo Development'],
    readingTime: 5,
    content: IBuiltABotThatReviewsMySavedReels,
    draft: false,
  },
  {
    slug: 'leetcode-interviews-are-pointless',
    topic: 'life',
    title: 'Why LeetCode Interviews Are Broken in the Age of AI',
    description:
      'How AI tools exposed the fundamental flaws in algorithm-based hiring, and why companies clinging to coding puzzles are missing the best developers.',
    publishedAt: '2025-07-15',
    tags: ['Interviews', 'Hiring', 'Development', 'Hot Takes', 'Career'],
    readingTime: 7,
    content: LeetCodeInterviewsArePointless,
    draft: false,
  },
  {
    slug: 'google-dark-patterns-2fa-ecosystem-trap',
    topic: 'life',
    title:
      'The Google Ecosystem Trap: How 2FA Becomes a Gateway to Data Harvesting',
    description:
      'How Google weaponizes two-factor authentication requirements to force app installations, trigger automatic photo backups, and push users toward paid storage subscriptions. A deep dive into the dark patterns that turn security into surveillance.',
    publishedAt: '2025-06-27',
    tags: [
      'Google',
      'Dark Patterns',
      'Privacy',
      'Security',
      '2FA',
      'UX Design',
      'Tech Ethics',
      'Data Collection',
    ],
    readingTime: 12,
    content: GoogleDarkPatterns2FAEcosystemTrap,
    draft: false,
  },
  {
    slug: 'building-healthcare-compliance-software',
    topic: 'marketing',
    title: 'Building Healthcare Compliance Software: Lessons from the Trenches',
    description:
      "How I learned to navigate HIPAA complexities while building enterprise healthcare platforms, and why the market is exploding beyond anyone's expectations.",
    publishedAt: '2025-06-07',
    tags: [
      'Healthcare',
      'HIPAA',
      'Compliance',
      'Enterprise',
      'AWS',
      'Security',
      'Full-Stack',
      'Business',
    ],
    readingTime: 8,
    content: HealthcareComplianceBlogPost,
    draft: false,
  },
  {
    slug: 'my-experience-programming-with-adhd',
    topic: 'life',
    title: 'My Experience Programming with ADHD',
    description:
      'An honest look at how ADHD affects my programming journey, the challenges, the unexpected advantages, and the strategies that actually work. For fellow neurodivergent developers who might be struggling.',
    publishedAt: '2025-06-05',
    tags: [
      'ADHD',
      'Neurodivergence',
      'Personal',
      'Mental Health',
      'Programming',
      'Productivity',
      'Development',
    ],
    readingTime: 9,
    content: MyExperienceProgrammingWithADHD,
    draft: false,
  },
  {
    slug: 'email-coding-best-practices-for-client-compatibility',
    topic: 'marketing',
    title: 'Email Coding Best Practices for Client Compatibility',
    description:
      'A comprehensive guide to building email templates that work across all major email clients. Learn the tricks, workarounds, and testing strategies that actually work in production.',
    publishedAt: '2025-05-28',
    tags: [
      'Email Development',
      'HTML',
      'CSS',
      'Web Development',
      'Best Practices',
      'Outlook',
      'Technical',
    ],
    readingTime: 8,
    content: EmailCodingBestPractices,
    draft: false,
  },
  {
    slug: 'why-new-haven-is-op',
    topic: 'life',
    title: 'Why New Haven is OP',
    description:
      "New Haven is way better than most people think. From Westville's walkability to West Rock hiking trails, plus a surprisingly great food scene that nobody talks about.",
    publishedAt: '2025-04-15',
    tags: [
      'New Haven',
      'Connecticut',
      'City Life',
      'Hiking',
      'Food',
      'Personal',
      'Local',
    ],
    readingTime: 7,
    content: NewHavenLoveLetter,
    draft: false,
  },
  {
    slug: 'why-rlcs-rocks',
    topic: 'life',
    title:
      "Why RLCS is the Best Esport You're Probably Not Watching (But Should Be)",
    description:
      "A passionate but accessible introduction to Rocket League Championship Series. It's soccer with rocket cars, and it's genuinely incredible to watch, even if you're not a gamer.",
    publishedAt: '2025-03-10',
    tags: ['RLCS', 'Esports', 'Rocket League', 'Gaming', 'Sports'],
    readingTime: 5,
    content: WhyRLCSRocks,
    draft: false,
  },
  {
    slug: 'ai-imposter-syndrome',
    topic: 'life',
    title:
      "Imposter Syndrome in the Age of AI: I Use Cursor and I Don't Feel Bad About It",
    description:
      'Honest thoughts on using AI for coding, productivity, and whether it makes you a "real" developer. Spoiler: results matter more than tools.',
    publishedAt: '2025-02-18',
    tags: [
      'AI',
      'Development',
      'Imposter Syndrome',
      'Productivity',
      'Hot Takes',
    ],
    readingTime: 6,
    content: AIImpostorSyndrome,
    draft: false,
  },
  {
    slug: 'welcome-to-my-blog',
    topic: 'life',
    title: 'Welcome to My Corner of the Internet!',
    description:
      "An honest introduction to what this blog is really about: development, hiking, music, plants, video games, and whatever else I'm obsessing over. Fair warning: this isn't your typical professional dev blog.",
    publishedAt: '2025-01-08',
    tags: ['Welcome', 'Personal', 'Life', 'Hobbies', 'Development'],
    readingTime: 3,
    content: WelcomeToBlog,
    draft: false,
  },
];

// Posts come out on their date in New York. The blog pages refresh themselves every hour (`revalidate`),
// so a post with a future date goes live by itself, without a new build.
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

export async function getBlogPosts(): Promise<BlogPost[]> {
  // Drafts and future posts only show while working on the site
  const now = today();
  const posts = process.env.NODE_ENV === 'production'
    ? blogPosts.filter(post => !post.draft && post.publishedAt <= now)
    : [...blogPosts];
  
  // Sort by published date (newest first)
  return posts.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find(post => post.slug === slug) || null;
}

export async function getBlogPostsByTag(tag: string): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  return posts.filter(post => post.tags?.includes(tag));
}

export function getAllTags(): string[] {
  const allTags = blogPosts.flatMap(post => post.tags || []);
  return Array.from(new Set(allTags)).sort();
}

// Helper function to create blog posts from React components
export function createBlogPost(
  slug: string,
  title: string,
  description: string,
  publishedAt: string,
  content: ComponentType,
  options: {
    topic?: Topic;
    updatedAt?: string;
    tags?: string[];
    readingTime?: number;
    draft?: boolean;
  } = {}
): BlogPost {
  return {
    slug,
    title,
    description,
    publishedAt,
    content,
    ...options,
    topic: options.topic ?? 'life',
    readingTime: options.readingTime || 5,
  };
} 