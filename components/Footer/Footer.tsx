"use client";
import css from '@/components/Footer/Footer.module.css';


function Footer() {
 
  return (
   <footer className={css.footer}>
  <div className={css.content}>
    <p>© 2026 NoteHub. All rights reserved.</p>
    <div className={css.wrap}>
      <p>Developer: Oleksandr</p>
      <p>
        Contact us:
        <a href="mailto:student@notehub.app">student@notehub.app</a>
      </p>
    </div>
  </div>
    </footer>
    

  );
}

export default Footer;




