import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation("contactForm"); // Form
  const { t: tModal } = useTranslation("modal"); // Modale

  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;     // salva riferimento PRIMA degli await
  setLoading(true);
  setOk(false);
  setErr(null);

    const fd = new FormData(e.currentTarget);

    try {
      const res = await fetch(
        "https://getform.io/f/d7380df4-6ae9-41fd-aeb9-ff53fbdcd6b8",
        {
          method: "POST",
          body: fd,
          headers: { Accept: "application/json" },
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status} – ${text.slice(0, 200)}`);
      }

      setOk(true);
      e.currentTarget.reset();
    } catch (error) {
      setErr(error?.message || "Invio fallito");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-4" autoComplete="on">
        <input
          type="text"
          name="_gotcha"
          style={{ display: "none" }}
          autoComplete="off"
        />

        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-[#f5f1ec]"
          >
            {t("fields.name")}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={t("placeholders.name")}
            className="mt-1 block w-full rounded-md p-2 shadow-sm border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6] dark:focus:ring-[#c9975d]"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 dark:text-[#f5f1ec]"
          >
            {t("fields.email")}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            placeholder={t("placeholders.email")}
            className="mt-1 block w-full rounded-md p-2 shadow-sm border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6] dark:focus:ring-[#c9975d]"
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700 dark:text-[#f5f1ec]"
          >
            {t("fields.message")}
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            autoComplete="off"
            placeholder={t("placeholders.message")}
            className="mt-1 block w-full rounded-md p-2 shadow-sm border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6] dark:focus:ring-[#c9975d]"
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex justify-center items-center font-semibold py-2 px-4 rounded transition bg-gray-900 text-white hover:opacity-90 disabled:opacity-60 dark:bg-[#e6d5c3] dark:text-[#180a07] dark:hover:bg-[#c9975d]"
        >
          {loading
    ? t("buttons.sending", { defaultValue: "Invio..." })   // 👈 fallback i18n
    : t("buttons.send",    { defaultValue: "Invia" })}
        </button>

        {err && (
          <p className="text-sm text-red-600 mt-2">{tModal("error.body")}</p>
        )}
      </form>

      {/* Modale */}
      {ok && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOk(false)}
        >
          <div
            className="max-w-md w-full rounded-2xl bg-white dark:bg-[#2b1a14] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold mb-2 dark:text-[#f5f1ec]">
              {tModal("success.title")}
            </h2>
            <p className="text-sm mb-4 text-gray-700 dark:text-[#f5f1ec]/80">
              {tModal("success.body")}
            </p>
            <button
              onClick={() => setOk(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md px-4 py-2 bg-gray-900 text-white dark:bg-[#e6d5c3] dark:text-[#180a07]"
            >
              {tModal("success.close")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
