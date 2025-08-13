import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation("contactForm");

  return (
    <form
      action="https://api.getform.io/v1/forms/d7380df4-6ae9-41fd-aeb9-ff53fbdcd6b8?token=9Jbae36S2hvDBwUXLiZxg34NTLCIWxR6HIysvqV5ofINJjgmWK9XQ8DlQa4i"
      method="POST"
      className="space-y-4"
       autoComplete="on"
    >
      <input type="hidden" 
      name="_gotcha" 
      style={{ display: "none" }} 
      autoComplete="off"/>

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
          className="
            mt-1 block w-full rounded-md p-2 shadow-sm
            border border-gray-300 bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6]
            dark:focus:ring-[#c9975d]
          "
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
          className="
            mt-1 block w-full rounded-md p-2 shadow-sm
            border border-gray-300 bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6]
            dark:focus:ring-[#c9975d]
          "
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
          className="
            mt-1 block w-full rounded-md p-2 shadow-sm
            border border-gray-300 bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            dark:border-[#e6d5c3]/40 dark:bg-[#2b1a14] dark:text-[#f5f1ec] dark:placeholder-[#d8c8b6]
            dark:focus:ring-[#c9975d]
          "
        ></textarea>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="
          flex justify-center items-center font-semibold py-2 px-4 rounded transition
          bg-gray-900 text-white hover:opacity-90
          dark:bg-[#e6d5c3] dark:text-[#180a07] dark:hover:bg-[#c9975d]
        "
      >
        {t("buttons.send")}
      </button>
    </form>
  );
}
