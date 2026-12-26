import SocialIcons from './SocialIcons.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-muted/15">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Sujit Sah. Kathmandu, Nepal.
        </p>
        <SocialIcons />
      </div>
    </footer>
  )
}