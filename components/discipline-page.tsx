import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { routes, t } from "@/lib/i18n";
import type { Discipline, Film, Locale } from "@/lib/types";
import { LoopVideo } from "./loop-video";
import { PlayButton } from "./player";

function FilmItem({ film, locale, large }: { film: Film; locale: Locale; large: boolean }) {
  const copy = t(locale);
  const title = film.title[locale];
  const still = <Image className="fill" src={film.poster} alt="" fill sizes={large ? "100vw" : "(max-width: 40rem) 100vw, 50vw"} quality={large ? 82 : 75} />;
  return (
    <li className="film">
      {film.video ? (
        <PlayButton className="shot" src={film.video} title={title} poster={film.poster} labels={copy} aria-label={`${copy.watch}, ${title}`}>
          {still}
          <span className="cue"><span className="play" /> {copy.watch}</span>
        </PlayButton>
      ) : (
        <div className="shot">{still}</div>
      )}
      <div className="body">
        <div>
          <h3>{title}</h3>
          {film.client && film.client !== title && <p className="meta">{film.client}</p>}
          {film.facts[locale] && <p className="meta">{film.facts[locale]}</p>}
        </div>
        <p>{film.text[locale]}</p>
      </div>
    </li>
  );
}

export async function DisciplinePage({ locale, discipline }: { locale: Locale; discipline: Discipline }) {
  const { films, prestations, settings } = await getContent();
  const copy = t(locale);
  const page = copy.pages[discipline];
  const stats = { mariages: settings.statsMariages, sport: settings.statsSport, entreprise: settings.statsEntreprise }[discipline][locale]
    .split("\n").map((line) => line.split("|").map((part) => part.trim())).filter(([value, label]) => value && label);
  const own = films.filter((film) => film.discipline === discipline);
  const services = prestations.filter((service) => service.discipline === discipline);

  return (
    <div className={`tint-${discipline}`}>
      <section className="d-hero">
        <div className="wrap"><h1>{page.title}</h1><p className="lead">{page.lead}</p></div>
      </section>
      <div className="d-film">
        <div className="wrap"><div className="frame"><LoopVideo name={discipline} pause={copy.pause} resume={copy.resume} /></div></div>
      </div>
      {stats.length > 0 && (
        <div className="wrap"><dl className="stats">{stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
      )}

      {own.length > 0 && (
        <section className="wrap films">
          <h2>{page.films}</h2>
          <ul className="film-list">{own.map((film, i) => <FilmItem key={film.id} film={film} locale={locale} large={i === 0} />)}</ul>
          {discipline === "sport" && (
            <div className="note"><Image src="/partners/asmd.webp" alt="" width={382} height={480} /><p>{copy.pages.asmd}</p></div>
          )}
        </section>
      )}

      {services.length > 0 && (
        <section className="wrap services">
          <h2>{page.services}</h2>
          <ul className="list">
            {services.map((service) => (
              <li key={service.id}>
                <h3>{service.title[locale]}</h3>
                <p>{service.text[locale]}</p>
                {service.points[locale] && <ul className="points">{service.points[locale].split("\n").filter(Boolean).map((point) => <li key={point}>{point}</li>)}</ul>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="ask">
        <div className="wrap">
          <h2>{page.cta}</h2>
          <div>
            <p className="lead">{page.ctaText}</p>
            <Link className="btn" href={`${routes[locale].contact}#${discipline}`}>{copy.hero.cta}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
