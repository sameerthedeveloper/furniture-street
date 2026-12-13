import { Site } from "@/components/Site";
import { ContentProvider } from "@/lib/content";
import { getSiteContent } from "@/lib/cms";

// Content comes from the CMS. Admin saves refresh this page at once; this is the fallback refresh.
export const revalidate = 300;

export default async function Home() {
  const content = await getSiteContent();
  return (
    <ContentProvider value={content}>
      <Site />
    </ContentProvider>
  );
}
