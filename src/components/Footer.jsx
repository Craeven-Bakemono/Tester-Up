// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 text-sm py-6 px-6 mt-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Testerup. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="https://www.testerup.com/privacy" className="hover:text-gray-900">
            Privacy Policy
          </a>
          <a href="https://www.testerup.com/terms" className="hover:text-gray-900">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
