/** Extra links at the foot of the admin navigation. */
export function NavExtras() {
  return (
    <div className="cw-nav-extras">
      <a className="cw-nav-extras__link" href="/" rel="noreferrer" target="_blank">
        <span aria-hidden="true" className="cw-nav-extras__dot" />
        View the live site
        <span className="cw-sr">(opens in a new tab)</span>
      </a>
    </div>
  )
}
