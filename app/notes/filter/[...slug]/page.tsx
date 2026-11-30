import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
 
type NotesProps = {
  params: Promise<{ slug: string[] }>;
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