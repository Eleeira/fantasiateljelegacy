export default function ContactForm() {
  return (
    <form action="https://api.getform.io/v1/forms/d7380df4-6ae9-41fd-aeb9-ff53fbdcd6b8?token=9Jbae36S2hvDBwUXLiZxg34NTLCIWxR6HIysvqV5ofINJjgmWK9XQ8DlQa4i"
            method="POST"
    className="space-y-4">
      <div>
        <input type="hidden" name="_gotcha" style={{ display: "none" }} />

        <label htmlFor="name" className="block text-sm font-medium text-gray-500 dark:text-gray-100">namn</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-500 dark:text-gray-100">e-post</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-500 dark:text-gray-100">meddelande</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        ></textarea>
      </div>

      <button
        type="submit"
        className="flex justify-center items-center bg-gray-300 hover:bg-gray-800 text-black hover:text-gray-100 font-semibold py-2 px-4 rounded"
      >
        Skicka Meddelande
      </button>
    </form>
  );
}
