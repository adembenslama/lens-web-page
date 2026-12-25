import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { TASWIRTY_URL, routes, t } from "@/lib/i18n";
import { day, fullDate, month, until, year } from "@/lib/dates";
import type { Locale } from "@/lib/types";
import { ContactSection } from "./contact-section";
import { Headlines, type Slide } from "./headlines";
import { Hero } from "./hero";
import { Mark } from "./logo";
import { TaswirtyName } from "./taswirty-name";
import { Wall } from "./wall";

const onTaswirty = (url: string) => /^https:\/\/(www\.)?taswirty\.tn(\/|$)/.test(url);

export async function Home({ locale }: { locale: Locale }) {
  const { une, films, agenda, equipe, partenaires, settings, today } = await getContent();
  const copy = t(locale);
  const own = routes[locale];
  const { mariages, sport, entreprise } = copy.sections;

  const links = { mariages: mariages.link, sport: sport.link, entreprise: entreprise.link, taswirty: copy.une.taswirty, contact: copy.une.contact };
  const slides: Slide[] = une.map((item) => ({
    id: item.id,
    image: item.image,
    tag: item.tag[locale],
    title: item.title[locale],
    text: item.text[locale],
    when: item.date && `${fullDate(item.date, locale)}${item.endDate > item.date ? `, ${until(item.endDate, locale)}` : ""}`,
    ended: Boolean(item.date) && (item.endDate || item.date) < today,
    href: own[item.page],
    link: links[item.page],
  }));
  // Past announcements go last, otherwise the order is the owner's
  slides.sort((a, b) => Number(a.ended) - Number(b.ended));

  const upcoming = agenda.filter((item) => (item.endDate || item.date) >= today).slice(0, 6);
  const recent = agenda.filter((item) => (item.endDate || item.date) < today).reverse().slice(0, 3);
  const races = films.filter((film) => film.discipline === "sport").slice(0, 3);
  const industry = films.filter((film) => film.discipline === "entreprise").slice(0, 3);

  return (
    <>
      <Hero locale={locale} showreel={settings.showreel} />

      {slides.length > 0 && <Headlines slides={slides} labels={copy.une} />}

      <section className="wrap intro"><p>{settings.intro[locale]}</p></section>

      <section className="weddings">
        <div className="main"><Image src="/photos/porte-bleue.jpg" alt="" fill sizes="(max-width: 62rem) 100vw, 58vw" quality={82} /></div>
        <div className="text">
          <figure><Image className="fill" src="/films/mariage-mer.jpg" alt="" fill sizes="(max-width: 62rem) 75vw, 46vw" /></figure>
          <h2>{mariages.title}</h2>
          <p>{mariages.text}</p>
          <p><Link className="link" href={own.mariages}>{mariages.link}</Link></p>
        </div>
      </section>

      <section>
        <div className="pano on-dark">
          <Image src="/films/sport-gazelles.jpg" className="fill" alt="" fill sizes="100vw" quality={82} />
          <div className="wrap">
            <h2>{sport.title}</h2>
            <div className="text">
              <p>{sport.text}</p>
              <Link className="link" href={own.sport}>{sport.link}</Link>
            </div>
          </div>
        </div>
        <ul className="races">
          {races.map((film) => (
            <li key={film.id}><h3>{film.title[locale]}</h3><small>{film.facts[locale]}</small></li>
          ))}
        </ul>
      </section>

      <section className="wrap industry">
        <div className="text">
          <h2>{entreprise.title}</h2>
          <p>{entreprise.text}</p>
          <Link className="link" href={own.entreprise}>{entreprise.link}</Link>
        </div>
        <div className="mosaic">
          {industry.map((film, i) => (
            <div key={film.id}><Image className="fill" src={film.poster} alt="" fill sizes={i ? "(max-width: 62rem) 40vw, 22vw" : "(max-width: 62rem) 60vw, 34vw"} /></div>
          ))}
        </div>
      </section>

      <section className="wrap also"><p>{copy.also}</p></section>

      <section className="tas">
        <div className="wrap grid">
          <div className="text">
            <TaswirtyName />
            <h2>{copy.taswirty.title}</h2>
            <p>{copy.taswirty.text}</p>
            <p className="tas-count"><strong>{settings.taswirtyPhotos[locale]}</strong> {copy.taswirty.count}</p>
            <div className="actions">
              <a className="btn" href={TASWIRTY_URL[locale]} rel="noopener">{copy.taswirty.cta}</a>
              <Link className="link" href={own.taswirty}>{copy.taswirty.more}</Link>
            </div>
            <p className="tas-by"><Mark /> {copy.taswirty.by}</p>
          </div>
          <Wall found={copy.taswirty.found} />
        </div>
      </section>

      <section className="wrap agenda">
        <header>
          <h2>{copy.agenda.title}</h2>
          {settings.notice[locale] && <p className="lead">{settings.notice[locale]}</p>}
          <Link className="btn" href={own.contact}>{copy.agenda.book}</Link>
        </header>
        <ul className="dates" aria-label={copy.agenda.upcoming}>
          {upcoming.length === 0 && <li>{copy.agenda.empty}</li>}
          {upcoming.map((item) => (
            <li key={item.id}>
              <time dateTime={item.date}>
                <b>{day(item.date)}</b>
                <span>{month(item.date, locale)}<br />{year(item.date)}</span>
              </time>
              <div><h3>{item.title}</h3><p>{item.place[locale]}{item.endDate > item.date && `, ${until(item.endDate, locale)}`}</p></div>
              {item.url && <a className="link" href={locale === "en" ? item.url.replace("taswirty.tn/fr/", "taswirty.tn/en/") : item.url} rel="noopener" aria-label={`${item.title}, ${onTaswirty(item.url) ? "Taswirty" : copy.agenda.site}`}>{onTaswirty(item.url) ? "Taswirty" : copy.agenda.site}</a>}
            </li>
          ))}
        </ul>
        {recent.length > 0 && (
          <p className="recent"><b>{copy.agenda.recent}</b> {recent.map((item) => `${item.title} (${item.place[locale]})`).join(", ")}</p>
        )}
      </section>

      <section className="wrap team" id="equipe">
        <h2>{copy.team.title}</h2>
        <ul style={{ "--n": Math.min(5, Math.max(3, equipe.length)) } as React.CSSProperties}>
          {equipe.map((member) => (
            <li key={member.id}>
              <div className="face"><Image className="fill" src={member.photo} alt="" fill sizes="(max-width: 62rem) 50vw, 20vw" /></div>
              <h3>{member.name}</h3>
              <p>{member.role[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="partners">
        <div className="wrap">
          <h2>{copy.partners.title}</h2>
          <ul>
            {partenaires.map((partner) => (
              <li key={partner.id}><Image src={partner.logo} alt={partner.name} width={240} height={120} sizes="12rem" /></li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection locale={locale} settings={settings} />
    </>
  );
}
