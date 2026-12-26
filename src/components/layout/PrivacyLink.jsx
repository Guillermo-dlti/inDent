import { Link } from 'react-router'

export default function PrivacyLink() {
  return (
    <Link
      to="/aviso-de-privacidad"
      className="text-white underline underline-offset-4 hover:text-white"
    >
      Aviso de privacidad
    </Link>
  )
}
