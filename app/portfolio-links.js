// Add only links and assets approved for public sharing.
export const links = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || '',
  resume: process.env.NEXT_PUBLIC_RESUME_URL || '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    'https://www.linkedin.com/in/vamsi-minnakanti/',
};

export const writing = [
  // { title: 'Article title', url: 'Direct article URL', summary: 'One-sentence takeaway' },
];
