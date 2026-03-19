import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold">
                <span className="text-[#9945FF]">SF</span>
                <span className="text-[#14F195]">🏭</span>
              </span>
            </Link>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              © {currentYear} SolFoundry — The factory that builds itself
            </span>
          </div>
          
          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/SolFoundry/solfoundry"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com/solfoundry"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://docs.solfoundry.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              Docs
            </a>
            <a
              href="https://solfoundry.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors font-mono"
            >
              CA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
