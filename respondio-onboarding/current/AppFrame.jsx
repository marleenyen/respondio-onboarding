import { Art } from '../assets/Art.jsx';
import { Button } from '../components/Button.jsx';
import './AppFrame.css';

const top = ['dashboard', 'inbox', 'contacts', 'ai', 'broadcast', 'workflows', 'reports', 'settings'];
const bottom = ['search', 'help', 'alerts', 'avatar', 'brand'];
const inert = { title: 'Not part of this prototype' };

function SideMenu({ title, groups }) {
  return (
    <nav className="frame__side frame__side--menu" aria-label={title}>
      <p className="frame__menu-title">{title}</p>
      {groups.map((group, index) => (
        <div className="frame__group" key={group.label ?? index}>
          {group.label && <p className="frame__group-label">{group.label}</p>}
          <ul>
            {group.items.map((item) => (
              <li key={item.label} className={`frame__item${item.selected ? ' is-selected' : ''}`} aria-current={item.selected ? 'page' : undefined}>
                {item.icon && <Art name={item.icon} />}
                {item.emoji && <span className="frame__emoji" aria-hidden="true">{item.emoji}</span>}
                <span>{item.label}</span>
                {item.tag && <span className="frame__tag">{item.tag}</span>}
                {item.count !== undefined && <span className={item.unread ? 'frame__count frame__count--unread' : 'frame__count'}>{item.count}</span>}
              </li>
            ))}
          </ul>
          {group.empty && <p className="frame__empty">{group.empty}</p>}
        </div>
      ))}
    </nav>
  );
}

/* Side panel: pass `menu` for a list of links, or `name` and `description` for a channel. */
export function AppFrame({ active = 'settings', logo = 'gmail', name, description, menu, started = false, onTutorial, helpFooter = false, wide = false, flush = false, title, onBack, topAction, children }) {
  const iconFor = (item) => {
    if (item === 'settings') return active === 'settings' ? 'rail-settings' : 'rail-settings-idle';
    if (item === 'inbox' && active === 'inbox') return 'rail-inbox-active';
    return `rail-${item}`;
  };
  return (
    <div className={`frame${menu || name ? '' : ' frame--no-side'}`}>
      <div className="frame__nav" aria-hidden="true">
        <Art name="rail-workspace" />
        <div className="frame__icons">
          <span className={`frame__guide${active === 'guide' ? ' is-active' : ''}`}><Art name={started ? 'rail-guide-started' : 'rail-guide'} /></span>
          <span className={`frame__icon frame__icon--guide${active === 'guide' ? ' is-active' : ''}`}><Art name="rail-guide-idle" /></span>
          {top.map((item) => <span key={item} className={`frame__icon frame__icon--${item}${item === active ? ' is-active' : ''}`}><Art name={iconFor(item)} /></span>)}
        </div>
        <div className="frame__icons frame__icons--end">
          {bottom.map((item) => <span key={item} className={`frame__icon frame__icon--${item}`}><Art name={`rail-${item}`} /></span>)}
        </div>
      </div>
      <div className="frame__topbar">
        {onBack && <Button variant="icon" icon="arrow" label="Back" onClick={onBack} />}
        <p>{title ?? name}</p>
        {topAction}
      </div>
      <header className="frame__banner">
        <Art name="notice" />
        <p>Your Growth Plan trial ends in 7 days on Dec 28, 2026. Upgrade now to avoid service disruption!</p>
        <div className="frame__banner-actions">
          <Button variant="secondary" {...inert}>Onboarding checklist</Button>
          <Button {...inert}>Upgrade now</Button>
        </div>
      </header>
      {menu && <SideMenu {...menu} />}
      {name && <aside className="frame__side" aria-label={name}>
        <Art name={logo} className="frame__logo" />
        <div className="frame__about">
          <p className="frame__name">{name}</p>
          <p className="frame__description">{description}</p>
        </div>
        {onTutorial && (
          <div className="frame__tutorial">
            <Art name="video-small" className="frame__thumb" />
            <Button variant="link" icon="video" onClick={onTutorial}>Step-by-Step Video Tutorial</Button>
          </div>
        )}
      </aside>}
      <main className={`frame__main${flush ? ' frame__main--flush' : ''}`}>
        {onTutorial && <p className="frame__help-strip"><Button variant="link" icon="video" onClick={onTutorial}>Step-by-Step Video Tutorial</Button></p>}
        <div className={`frame__content${wide ? ' frame__content--wide' : ''}`}>
          {children}
          {helpFooter && (
            <p className="frame__help">
              Visit our <Button variant="link" href="https://respond.io/help" newTab>Help Center</Button> if you need step-by-step guidance to connect this Channel.
            </p>
          )}
        </div>
      </main>
      <span className="frame__copilot" aria-hidden="true"><Art name="copilot" /></span>
    </div>
  );
}
