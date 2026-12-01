"use client";

import css from './Notes.client.module.css';

import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';

import NoteList from '@/components/NoteList/NoteList';
import Link from 'next/link';

import { fetchNotes } from '@/lib/api';

import { useState } from 'react';
import { useQuery, keepPreviousData} from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';

type NotesClientProps = {
  tag?: string;
};



function NotesClient({tag}: NotesClientProps) {
   const [page, setPage] = useState(1)

  const [search, setSearch] = useState("");
  
    const [debouncedSearch] = useDebounce(search, 1000);
  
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
  
    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                {<SearchBox onSearch={handleSearchChange} search={search} />}
                {isSuccess && data.totalPages > 1 &&
                    <Pagination
                        totalPages={data.totalPages}
                        currentPage={page}
                        onPageChange={setPage} />}
                <Link href="/notes/action/create" className={css.button}>
                    Create note +
                </Link>
            </header>
            {data && <NoteList notes={data.notes} />}
        </div >
    );
}

export default NotesClient;