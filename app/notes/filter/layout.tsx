import css from './Layout.module.css';

type LayoutProps = {
    sidebar: React.ReactNode;
  children: React.ReactNode;

};

const NotesLayout = ({ sidebar, children }: LayoutProps) => {
  return (
      <section className={css.container}>
          <div className={css.sidebar}>{sidebar}</div>
      <div className={css.notesWrapper}>{children}</div>
    </section>
  );
};

export default NotesLayout;
