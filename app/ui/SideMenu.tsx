export function SideMenu() {
  return (
    <ul className="menu menu-paged menu-vertical bg-base-200 rounded-box w-56 lg:w-auto gap-10">
      <li>
        <a className="btn " href=".">
          Home
        </a>
      </li>
      <li>
        <a className="btn " href="/about">
          About
        </a>
      </li>
      <li>
        <a className="btn " href="/shows">
          Shows
        </a>
      </li>
    </ul>
  );
}
