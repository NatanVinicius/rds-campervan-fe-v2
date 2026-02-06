import { Link } from 'react-router';

type Props = {
  open: boolean;
};

export default function MobileMenu({ open }: Props) {
  return (
    <nav
      className={`
        md:hidden
        w-full
        transition-all ease-in-out
        ${open ? 'opacity-100' : 'opacity-0'}
      `}
    >
      <ul className="flex flex-col items-center gap-4 pb-6">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/aboutus">About us</Link>
        </li>
        <li>
          <Link to="/contactus">Contact us</Link>
        </li>
      </ul>
    </nav>
  );
}
