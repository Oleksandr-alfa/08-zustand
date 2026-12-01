"use client";

import css from "./NoteForm.module.css";
import { useId } from 'react';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "@/lib/api";
import { useRouter } from "next/navigation";
import {useNoteFormStore} from "@/lib/store/noteStore";

function NoteForm() {
  const fieldId = useId();
  const router = useRouter();
  const queryClient = useQueryClient();
    const { draft, setDraft, clearDraft } = useNoteFormStore();

  const { mutate } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      clearDraft();
      router.push("/notes/filter/all");
    }
  });
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setDraft({...draft, [name]: value})
  }
     
   
  
   

  const handleSubmit = (formData: FormData) => {
    const values = formData.get("title") && formData.get("content") && formData.get("tag") ? {
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      tag: formData.get("tag") as "Todo" | "Work" | "Personal" | "Meeting" | "Shopping"
    } : undefined;

    if (values) {
      mutate(values);
      // actions.resetForm()
    }
  };
  return (
    <form action={handleSubmit} className={css.form}>
  <fieldset className={css.formGroup}>
        <label htmlFor={`${fieldId}-title`}>Title</label>
        <input id={`${fieldId}-title`} type="text" name="title" className={css.input} onChange={handleChange} defaultValue={draft.title} required/>
    
  </fieldset>

  <fieldset className={css.formGroup}>
        <label htmlFor={`${fieldId}-content`}>Content</label>
          <textarea
      id={`${fieldId}-content`}
      name="content"
      rows={8}
          className={css.textarea}
          onChange={handleChange}
          defaultValue={draft.content}
    />
    
  </fieldset>

  <fieldset className={css.formGroup}>
    <label htmlFor={`${fieldId}-tag`}>Tag</label>
        <select id={`${fieldId}-tag`} name="tag" className={css.select} onChange={handleChange} defaultValue={draft.tag}>
          
      <option value="Todo">Todo</option>
      <option value="Work">Work</option>
      <option value="Personal">Personal</option>
      <option value="Meeting">Meeting</option>
      <option value="Shopping">Shopping</option>
    </select>
      
  </fieldset>

  <div className={css.actions}>
        <button onClick={ () => router.push("/notes/filter/all")} type="button" className={css.cancelButton}>
      Cancel
    </button>
        <button
                type="submit"
                className={css.submitButton}
                disabled={false}
    >
      Create note
    </button>
  </div>
      </form>)
  
  
};

export default NoteForm;