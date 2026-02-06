import { Link } from 'react-router';

export const DesktopMenu = () => {
  return (
    <>
      <div className="hidden sm:block flex-1">
        <nav>
          <ul className="flex justify-center gap-6">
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
      </div>
    </>
  );
};
