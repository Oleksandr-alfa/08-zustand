import NotePreviewClient from './NotePreview.client';
import { fetchNoteById } from '@/lib/api';
import { QueryClient, HydrationBoundary, dehydrate} from '@tanstack/react-query';



type NotePreviewProps = {
  params: Promise<{ id: string }>;
};
 async function NotePreview({ params }: NotePreviewProps) {
    
const { id } = await params;
    const queryClient = new QueryClient();
    
    await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    });
    
    return (
        
        <HydrationBoundary state={dehydrate(queryClient)}>
    
      
         <NotePreviewClient />
      
    
    </HydrationBoundary>
      

    );
}

export default NotePreview;