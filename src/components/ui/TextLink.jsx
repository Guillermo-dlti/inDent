import { Link } from 'react-router'

/** Enlace de texto destacado, para invitar a otra página. */
export default function TextLink(props) {
  return (
    <Link
      className="text-[19px] font-semibold underline underline-offset-[5px]"
      {...props}
    />
  )
}
