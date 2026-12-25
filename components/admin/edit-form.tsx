"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { saveItem, saveSettings, type FormState } from "@/app/admin/actions";
import type { Field } from "@/lib/schema";
import type { L } from "@/lib/types";
import { ImageField } from "./image-field";

type Values = Record<string, string | L>;

const isLocalized = (field: Field) => field.type === "ltext" || field.type === "larea";

function start(fields: Field[], initial: Record<string, unknown>): Values {
  return Object.fromEntries(
    fields.map((field) => {
      const value = initial[field.name];
      if (isLocalized(field)) return [field.name, { fr: "", en: "", ...(value as L | undefined) }];
      return [field.name, typeof value === "string" ? value : field.options?.[0].value ?? ""];
    }),
  );
}

type Props = {
  groups: { title: string; fields: Field[] }[];
  initial: Record<string, unknown>;
  target: { collection: string; id: string | null } | null;
  cancel?: string;
};

/** Next.js keeps visited pages in memory. The key gives each visit a fresh form, without a draft cancelled earlier. */
export function EditForm(props: Props) {
  return <Fields key={useRouter().bfcacheId} {...props} />;
}

function Fields({ groups, initial, target, cancel }: Props) {
  const [values, setValues] = useState(() => start(groups.flatMap((group) => group.fields), initial));
  const [state, setState] = useState<FormState>({ errors: {} });
  const [dirty, setDirty] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [pending, begin] = useTransition();
  const form = useRef<HTMLFormElement>(null);

  const set = (name: string, value: string | L) => {
    setValues((current) => ({ ...current, [name]: value }));
    setDirty(true);
  };

  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  useEffect(() => {
    if (!dirty || pending) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    // Links inside the dashboard change page without a browser warning
    const ask = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href^='/admin']");
      if (!link || link.hasAttribute("data-discard") || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (!confirm("Quitter sans enregistrer vos modifications ?")) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    addEventListener("beforeunload", warn);
    addEventListener("click", ask, true);
    return () => {
      removeEventListener("beforeunload", warn);
      removeEventListener("click", ask, true);
    };
  }, [dirty, pending]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    // Browsers report a half-typed date as empty, which would save as "no date"
    const unfinished = [...(form.current?.querySelectorAll<HTMLInputElement>('input[type="date"]') ?? [])].filter((date) => date.validity.badInput);
    if (unfinished.length > 0) {
      setState({ errors: Object.fromEntries(unfinished.map((date) => [date.id, "Cette date est incomplète ou n’existe pas."])) });
      return;
    }
    begin(async () => {
      try {
        const result = target ? await saveItem(target.collection, target.id, values) : await saveSettings(values);
        // A saved item redirects to its list, so there is nothing left to show here
        if (!result) return;
        setState(result);
        if (result.saved) setDirty(false);
      } catch (error) {
        if ((error as { digest?: string }).digest?.startsWith("NEXT_")) throw error;
        setState({ errors: { form: "L’enregistrement a échoué. Vérifiez votre connexion, puis réessayez." } });
      }
    });
  }

  const input = (field: Field, id: string, value: string, onChange: (value: string) => void, error?: string, describedBy?: string) => {
    const common = { id, value, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(event.target.value) } as const;
    if (field.type === "area" || field.type === "larea") return <textarea {...common} rows={4} />;
    if (field.type === "select") return <select {...common}>{field.options!.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select>;
    return <input {...common} type={field.type === "date" ? "date" : "text"} inputMode={field.type === "link" ? "url" : undefined} />;
  };

  return (
    <form ref={form} className="edit" onSubmit={submit} noValidate>
      {groups.map((group) => (
        <fieldset key={group.title}>
          {group.title && <legend>{group.title}</legend>}
          {group.fields.map((field) => {
            const hint = field.hint && <p className="hint" id={`${field.name}-hint`}>{field.hint}</p>;
            const label = field.required ? field.label : `${field.label} (facultatif)`;
            if (field.type === "image") {
              return <ImageField key={field.name} name={field.name} label={label} hint={field.hint} value={values[field.name] as string} error={state.errors[field.name]} dark={field.name === "logo"} onBusy={(busy) => setUploads((count) => count + (busy ? 1 : -1))} onChange={(value) => set(field.name, value)} />;
            }
            if (isLocalized(field)) {
              const value = values[field.name] as L;
              return (
                <div key={field.name} className="field" role="group" aria-labelledby={`${field.name}-label`}>
                  <span className="label" id={`${field.name}-label`}>{label}</span>
                  {hint}
                  <div className="langs">
                    {(["fr", "en"] as const).map((lang) => {
                      const id = `${field.name}-${lang}`;
                      const error = state.errors[`${field.name}.${lang}`];
                      return (
                        <div key={lang}>
                          <label htmlFor={id} className="lang-label">{lang === "fr" ? "Français" : "Anglais"}</label>
                          {input(field, id, value[lang], (next) => set(field.name, { ...value, [lang]: next }), error, error ? `${id}-error` : undefined)}
                          {error && <p className="error" id={`${id}-error`}>{error}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }
            const error = state.errors[field.name];
            return (
              <div key={field.name} className="field">
                <label htmlFor={field.name}>{label}</label>
                {hint}
                {input(field, field.name, values[field.name] as string, (next) => set(field.name, next), error, error ? `${field.name}-error` : field.hint ? `${field.name}-hint` : undefined)}
                {error && <p className="error" id={`${field.name}-error`}>{error}</p>}
              </div>
            );
          })}
        </fieldset>
      ))}
      <p className="hint">Si vous laissez l’anglais vide, le texte français s’affiche aussi sur le site en anglais.</p>
      <div className="save">
        <button className="btn" disabled={pending || uploads > 0}>{uploads > 0 ? "Envoi de l’image…" : pending ? "Enregistrement…" : "Enregistrer"}</button>
        {cancel && <Link href={cancel} data-discard="">Annuler</Link>}
        <div role="status">
          {state.errors.form && <p className="error">{state.errors.form}</p>}
          {!state.errors.form && Object.keys(state.errors).length > 0 && <p className="error">Corrigez les champs signalés.</p>}
          {state.saved && !dirty && <p className="ok">Enregistré. Le site est à jour.</p>}
        </div>
      </div>
    </form>
  );
}
