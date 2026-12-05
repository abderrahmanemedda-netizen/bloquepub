import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { site } from "../data/site";
import { usePageMeta } from "../lib/seo";

const subjectOptions = [
  { value: "general", label: "Question générale" },
  { value: "faux-positif", label: "Signaler un faux positif" },
  { value: "pub-manquee", label: "Signaler une publicité manquée" },
  { value: "abonnement", label: "Abonnement et offres" },
  { value: "partenariat", label: "Partenariat" },
  { value: "securite", label: "Signaler un problème de sécurité" },
  { value: "autre", label: "Autre" },
] as const;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message" | "consent", string>>;
type FormStatus = "idle" | "submitting" | "success" | "error";

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Indiquez votre nom (deux caractères minimum).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Saisissez une adresse électronique valide, par exemple nom@domaine.fr.";
  }
  if (!values.subject) {
    errors.subject = "Choisissez un sujet pour votre message.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Décrivez votre demande en vingt caractères minimum.";
  }
  if (!values.consent) {
    errors.consent = "Vous devez accepter l'utilisation de ces informations pour recevoir une réponse.";
  }
  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950/60 dark:text-white";
const inputOk = "border-slate-300 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-white/15";
const inputError = "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500";

function inputClasses(hasError: boolean): string {
  return `${inputBase} ${hasError ? inputError : inputOk}`;
}

export function Contact() {
  usePageMeta({
    title: "Contact — écrire à l'auteur du projet",
    description:
      "Une question, un faux positif, une offre ou un partenariat : écrivez à l'auteur du projet Bloquepub via le formulaire de contact.",
    path: "/contact",
  });

  const [searchParams] = useSearchParams();
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  const resolveSubject = (value: string | null) =>
    value && subjectOptions.some((option) => option.value === value) ? value : "general";

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: resolveSubject(searchParams.get("sujet")),
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const subject = searchParams.get("sujet");
    if (subject && subjectOptions.some((option) => option.value === subject)) {
      setValues((current) => ({ ...current, subject }));
    }
  }, [searchParams]);

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field as keyof FieldErrors]) return current;
      const next = { ...current };
      delete next[field as keyof FieldErrors];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, sentAt: new Date().toISOString() }),
        });
        if (!response.ok) {
          throw new Error(`Réponse inattendue : ${response.status}`);
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }

      setStatus("success");
      setValues({ name: "", email: "", subject: "general", message: "", consent: false });
    } catch {
      setStatus("error");
      setSubmitError(
        `L'envoi a échoué. Réessayez dans quelques instants ou écrivez directement à ${site.email}.`,
      );
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrors({});
    setSubmitError(null);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 h-72 w-[34rem] rounded-full bg-emerald-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Une question, une idée ? Écrivez-moi.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Faux positif, publicité manquée, proposition de partenariat ou simple curiosité : chaque message est lu et
            traité par l'auteur du projet.
          </p>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="card-surface p-6 sm:p-8">
            {!endpoint ? (
              <p className="mb-6 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
                Mode démonstration : le formulaire simule l'envoi et n'effectue aucune requête réseau. Configurez
                <code className="mx-1 rounded bg-amber-500/15 px-1 font-mono">VITE_CONTACT_ENDPOINT</code> pour brancher
                un vrai service.
              </p>
            ) : null}

            {status === "success" ? (
              <div role="status" className="py-6 text-center">
                <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Icon name="checkCircle" className="size-7" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  Message envoyé, merci !
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {endpoint
                    ? "Votre message a bien été reçu. Réponse sous 48 heures ouvrées."
                    : "Mode démonstration : aucun message n'a été transmis. En production, la demande arriverait dans la boîte de contact du projet."}
                </p>
                <Button onClick={resetForm} variant="secondary" className="mt-6">
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-nom" className="mb-1.5 block text-sm font-medium text-slate-900 dark:text-white">
                      Nom complet <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-nom"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "erreur-nom" : undefined}
                      className={inputClasses(Boolean(errors.name))}
                      placeholder="Camille Moreau"
                    />
                    {errors.name ? (
                      <p id="erreur-nom" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-courriel" className="mb-1.5 block text-sm font-medium text-slate-900 dark:text-white">
                      Adresse électronique <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-courriel"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "erreur-courriel" : undefined}
                      className={inputClasses(Boolean(errors.email))}
                      placeholder="nom@domaine.fr"
                    />
                    {errors.email ? (
                      <p id="erreur-courriel" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-sujet" className="mb-1.5 block text-sm font-medium text-slate-900 dark:text-white">
                    Sujet <span className="text-rose-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-sujet"
                    name="subject"
                    required
                    value={values.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "erreur-sujet" : undefined}
                    className={inputClasses(Boolean(errors.subject))}
                  >
                    {subjectOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.subject ? (
                    <p id="erreur-sujet" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-900 dark:text-white">
                      Message <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{values.message.length}/1200</span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    required
                    maxLength={1200}
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "erreur-message" : "aide-message"}
                    className={`${inputClasses(Boolean(errors.message))} resize-y`}
                    placeholder="Décrivez votre demande. Pour un faux positif, indiquez l'adresse du site concerné."
                  />
                  {errors.message ? (
                    <p id="erreur-message" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.message}
                    </p>
                  ) : (
                    <p id="aide-message" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      Jamais publié. Utilisé uniquement pour vous répondre.
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <div className="flex items-start gap-3">
                    <input
                      id="contact-consentement"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(event) => updateField("consent", event.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "erreur-consentement" : undefined}
                      className="mt-0.5 size-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 dark:border-white/20 dark:bg-slate-950"
                    />
                    <label htmlFor="contact-consentement" className="text-sm text-slate-600 dark:text-slate-300">
                      J'accepte que les informations saisies soient utilisées pour traiter ma demande. Aucun transfert à
                      des tiers.
                    </label>
                  </div>
                  {errors.consent ? (
                    <p id="erreur-consentement" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.consent}
                    </p>
                  ) : null}
                </div>

                {status === "error" && submitError ? (
                  <p role="alert" className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-300">
                    {submitError}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button type="submit" size="lg" disabled={status === "submitting"}>
                    {status === "submitting" ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="size-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950"
                        />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <Icon name="send" className="size-4" />
                        Envoyer le message
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Champs marqués * obligatoires.</p>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="card-surface p-6">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">Écrire directement</h2>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <Icon name="mail" className="size-4" />
                {site.email}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Adresse de contact de l'auteur du projet. Délai de réponse habituel : 48 heures ouvrées.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Icon name="clock" className="size-3.5" />
                Réponse personnelle, sous 48 heures ouvrées en moyenne.
              </p>
            </div>

            <div className="card-surface p-6">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">Raccourcis utiles</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {[
                  { to: "/faq", label: "Consulter les questions fréquentes" },
                  { to: "/telechargement", label: "Télécharger pour votre système" },
                  { to: "/contact?sujet=pub-manquee", label: "Signaler une publicité manquée" },
                  { to: "/projet", label: "Contribuer au projet" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <Icon name="arrowRight" className="size-3.5" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface p-6">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                <Icon name="lock" className="size-4 text-emerald-500" />
                Confidentialité
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Ce site ne dépose aucun cookie de suivi. Les informations du formulaire servent uniquement à répondre à
                votre demande et ne sont transmises à aucun partenaire.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
