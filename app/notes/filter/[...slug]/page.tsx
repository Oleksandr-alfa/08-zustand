
import { Metadata } from 'next';
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
 
type NotesProps = {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: NotesProps): Promise<Metadata> {
  const { slug } = await params;
  const currentTag = slug.at(-1);
  const tagFilter = !currentTag || currentTag === 'all' ? undefined : currentTag;

  if (!tagFilter) {
    return {
      title: 'All Notes | NoteHub',
      description: 'Browse, search, and filter all notes in NoteHub.',
      openGraph: {
        title: 'All Notes',
        description: 'Browse, search, and filter all notes in NoteHub.',
        url: 'https://08-zustand-rho-blue.vercel.app/notes/filter/all',
        siteName: 'NoteHub',
        images: [{
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: 'All Notes',
        }],
      },
    };
  }

  return {
    title: `${tagFilter} Notes | NoteHub`,
    description: `Browse and manage notes tagged with ${tagFilter} in NoteHub`,
    openGraph: {
      title: `${tagFilter} Notes`,
      description: `Browse and manage notes tagged with ${tagFilter} in NoteHub`,
      url: `https://08-zustand-rho-blue.vercel.app/notes/filter/${tagFilter}`,
      siteName: 'NoteHub',
      images: [{
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: `${tagFilter} Notes`,
      }],
   
    }
  }
}

async function Notes({params}: NotesProps) {
  
  const { slug } = await params;
  const currentTag = slug.at(-1);
  const tagFilter = !currentTag || currentTag === 'all' ? undefined : currentTag;

 
  const queryClient = new QueryClient();
	
	await queryClient.prefetchQuery({
    queryKey: ["notes", 1, '', tagFilter ?? ''],
    queryFn: () => fetchNotes('', 1, tagFilter),
	});

  return (	<HydrationBoundary state={dehydrate(queryClient)}><NotesClient tag={tagFilter} /></HydrationBoundary>
   );
}

export default Notes;