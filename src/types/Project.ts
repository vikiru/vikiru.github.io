export type Project = {
  slug: string;
  name: string;
  description: string;
  seoDescription: string;
  startDate: string;
  endDate: string;
  technologiesUsed: string[];
  featured: boolean;
  hidden: boolean;
  contributors: string;
  githubUrl: string;
  documentationUrl: string;
  projectPageUrl: string;
  videoPath: string;
  accomplishments: string[];
};
