"use client";

import css from './Notes.client.module.css';

import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import NoteList from '@/components/NoteList/NoteList';

import { fetchNotes } from '@/lib/api';

import { useState } from 'react';
import { useQuery, keepPreviousData} from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
// import { useParams } from 'next/navigation';
type NotesClientProps = {
  tag?: string;
};



function NotesClient({tag}: NotesClientProps) {
   const [page, setPage] = useState(1)
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  
    const [debouncedSearch] = useDebounce(search, 1000);
  // const params = useParams<{ slug?: string[] }>();
  // const currentTag = params.slug?.at(-1);
  // const tag = !currentTag || currentTag === 'all' ? undefined : currentTag;
  
  const { data, isSuccess } = useQuery({
    queryKey: ["notes", page, debouncedSearch, tag],
    queryFn: () => fetchNotes(debouncedSearch, page, tag),
    placeholderData: keepPreviousData,
      staleTime: 60 * 1000,
  });
 
  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1);
  };
  

  const openModal = ()=>{
    setIsOpenModal(true);
  }

  const closeModal = () => {
    setIsOpenModal(false);
  }
 
    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                {<SearchBox onSearch={handleSearchChange} search={search} />}
                {isSuccess && data.totalPages > 1 &&
                    <Pagination
                        totalPages={data.totalPages}
                        currentPage={page}
                        onPageChange={setPage} />}
                <button onClick={openModal} className={css.button}>Create note +</button>
                {isOpenModal && <Modal onClose={closeModal}><NoteForm onClose={closeModal} /></Modal>}
            </header>
            {data && <NoteList notes={data.notes} />}
        </div >
    );
}

export default NotesClient;