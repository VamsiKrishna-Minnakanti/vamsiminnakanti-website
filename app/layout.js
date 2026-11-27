import './globals.css';

const site = "https://vamsiminnakanti.com";

export const metadata = {
  metadataBase: new URL(site),
  alternates: { canonical: "/" },
  title: "Vamsi Krishna Minnakanti | Lead Mobile Engineer",
  description: "Vamsi Krishna Minnakanti, Lead Mobile Engineer. Selected work in checkout, offline-first retail systems, and healthcare mobile platforms.",
  openGraph: {
    type: "website",
    url: "/",
    title: "Vamsi Krishna Minnakanti | Lead Mobile Engineer",
    description: "Selected work in retail commerce and healthcare mobile systems.",
    images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: "Vamsi Krishna Minnakanti, Lead Mobile Engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/social-preview.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Vamsi Krishna Minnakanti",
          jobTitle: "Lead Mobile Engineer",
          url: site,
        }) }} />
        {children}
      </body>
    </html>
  );
}
