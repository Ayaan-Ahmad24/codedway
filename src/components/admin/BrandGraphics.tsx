import Image from 'next/image'

export function AdminLogo() {
  return (
    <div aria-label="Codedway" className="codedway-admin-logo" role="img">
      <Image alt="" aria-hidden="true" height={57} priority src="/brand/codedway-mark.svg" width={110} />
      <span>Codedway</span>
    </div>
  )
}

export function AdminIcon() {
  return (
    <Image
      alt="Codedway"
      className="codedway-admin-icon"
      height={57}
      priority
      src="/brand/codedway-mark.svg"
      width={110}
    />
  )
}
