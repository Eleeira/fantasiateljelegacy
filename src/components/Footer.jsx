export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-[#180a07] mt-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-300">
        <p>&copy; {new Date().getFullYear()} Fantasiateljé. Skapad av Adina. Alla rättigheter förbehålls.</p>
        <div className="space-x-4 mt-2 md:mt-0">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:info@fantasiatelje.se"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}