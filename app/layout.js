import "./globals.css";

export const metadata = {
  title: "Smruti Pote | AI Engineer & Data Analyst Portfolio",
  description: "AI Engineer with 3 years at Amazon. Specializing in Generative AI, RAG systems, agentic workflows, and cloud deployment. MSc in Artificial Intelligence at NCI, Dublin.",
  keywords: "AI Engineer, Machine Learning, Data Analyst, Portfolio, Smruti Pote, Amazon, RAG, LangChain, Dublin",
  authors: [{ name: "Smruti Pote" }],
  openGraph: {
    title: "Smruti Pote | AI Engineer & Data Analyst",
    description: "AI Engineer with 3 years at Amazon. Building production AI systems, RAG pipelines, and agentic workflows.",
    type: "website",
    locale: "en_IE",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
