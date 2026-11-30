'use client';


import css from './NotePreview.client.module.css';
import Modal from '@/components/Modal/Modal'


import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { fetchNoteById } from '@/lib/api';

function NotePreviewClient() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

  const { data: note, isLoading, isError} = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });
   
   


    
    const closeModal = () => {
        router.back();
    };

    if (isLoading) {
    return (
      <Modal onClose={closeModal}>
        <p>Loading, please wait...</p>
      </Modal>
    );
    };

    if (isError) {
    return (
      <Modal onClose={closeModal}>
        <p className={css.error}>
        Could not fetch note details.
        </p>
      </Modal>
    );
    };

 

    return (
     
         <Modal onClose={closeModal}><main className={css.main}>
            <div className={css.container}>
                <div className={css.item}>
                    <div className={css.header}>
                        <h2>{note?.title}</h2>
                    </div>
                    <p className={css.tag}>{note?.tag}</p>
                    <p className={css.content}>{note?.content}</p>
                    <p className={css.date}>{`Created at: ${note?.createdAt}`}</p>
                </div>
            </div>
        </main>
            </Modal>
    );
}

export default NotePreviewClient;