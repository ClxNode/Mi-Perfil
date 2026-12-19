import { profile } from '../data/profile'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-center text-sm text-muted lg:px-8">
        <p>
          © {currentYear} {profile.fullName}
        </p>
      </div>
    </footer>
  )
}
