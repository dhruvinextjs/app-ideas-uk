// 'use client';
// import { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { siteConfig, navigation, headerCta } from '@/config/site';
// import { Icon } from '@/lib/icons';
// import Button from '@/components/ui/Button';
// import Container from '@/components/ui/Container';
// import styles from './Header.module.css';

// export default function Header() {
//   const [open, setOpen] = useState(false);
//   const close = () => setOpen(false);

//   return (
//     <header className={styles.header}>
//       <Container>
//         <div className={styles.bar}>
//           <Link href="/" className={styles.logo} aria-label={`${siteConfig.name} home`} onClick={close}>
//             <Image src={siteConfig.logo} alt={siteConfig.name} width={190} height={52} priority />
//           </Link>

//           <nav className={styles.nav} aria-label="Main">
//             <ul className={styles.list}>
//               {navigation.map((item) => (
//                 <li key={item.label} className={styles.item}>
//                   <Link href={item.href} className={styles.link}>
//                     {item.label}
//                     {item.children && <Icon name="ChevronDown" size={14} />}
//                   </Link>
//                   {item.children && (
//                     <ul className={styles.dropdown}>
//                       {item.children.map((c) => (
//                         <li key={c.href}><Link href={c.href} className={styles.dropLink}>{c.label}</Link></li>
//                       ))}
//                     </ul>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           <div className={styles.actions}>
//             <Button href={headerCta.href} size="sm" className={styles.cta}>{headerCta.label}</Button>
//             <button
//               type="button"
//               className={styles.burger}
//               aria-label={open ? 'Close menu' : 'Open menu'}
//               aria-expanded={open}
//               aria-controls="mobile-menu"
//               onClick={() => setOpen(!open)}
//             >
//               <Icon name={open ? 'X' : 'Menu'} size={26} />
//             </button>
//           </div>
//         </div>
//       </Container>

//       <div id="mobile-menu" className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`}>
//         <Container>
//           <ul>
//             {navigation.map((item) => (
//               <li key={item.label}>
//                 <Link href={item.href} className={styles.mLink} onClick={close}>{item.label}</Link>
//                 {item.children && (
//                   <ul className={styles.mSub}>
//                     {item.children.map((c) => (
//                       <li key={c.href}><Link href={c.href} onClick={close}>{c.label}</Link></li>
//                     ))}
//                   </ul>
//                 )}
//               </li>
//             ))}
//           </ul>
//           <Button href={headerCta.href} size="sm" className={styles.mCta}>{headerCta.label}</Button>
//         </Container>
//       </div>
//     </header>
//   );
// }


'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, navigation, headerCta } from '@/config/site';
import { Icon } from '@/lib/icons';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import MegaMenu from './MegaMenu';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Link href="/" className={styles.logo} aria-label={`${siteConfig.name} home`} onClick={close}>
            <Image src={siteConfig.logo} alt={siteConfig.name} width={190} height={52} priority />
          </Link>

          <nav className={styles.nav} aria-label="Main">
            <ul className={styles.list}>
              {navigation.map((item) => (
                <li key={item.label} className={`${styles.item} ${item.mega ? styles.itemMega : ''}`}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    {...(item.mega || item.children ? { 'aria-haspopup': 'true' } : {})}
                  >
                    {item.label}
                    {(item.children || item.mega) && <Icon name="ChevronDown" size={14} />}
                  </Link>

                  {/* big white mega menu (e.g. Company) */}
                  {item.mega && (
                    <div className={styles.megaWrap}>
                      <MegaMenu data={item.mega} />
                    </div>
                  )}

                  {/* normal small dropdown */}
                  {!item.mega && item.children && (
                    <ul className={styles.dropdown}>
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} className={styles.dropLink}>{c.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Button href={headerCta.href} size="sm" className={styles.cta}>{headerCta.label}</Button>
            <button
              type="button"
              className={styles.burger}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'X' : 'Menu'} size={26} />
            </button>
          </div>
        </div>
      </Container>

      <div id="mobile-menu" className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`}>
        <Container>
          <ul>
            {navigation.map((item) => {
              const sub = item.mega ? item.mega.items : item.children;
              return (
                <li key={item.label}>
                  <Link href={item.href} className={styles.mLink} onClick={close}>{item.label}</Link>
                  {sub && (
                    <ul className={styles.mSub}>
                      {sub.map((c) => (
                        <li key={c.href}><Link href={c.href} onClick={close}>{c.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <Button href={headerCta.href} size="sm" className={styles.mCta}>{headerCta.label}</Button>
        </Container>
      </div>
    </header>
  );
}