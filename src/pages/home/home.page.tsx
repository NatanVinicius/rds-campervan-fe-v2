import { Header } from '../../components/layout/header/Header';
import { SearchSection } from './search-section/search.section';
import imgBgHomeMobile from '../../../assets/bg-home-mobile.jpg';

export const Home = () => {
  return (
    <>
      <div className="relative w-full min-h-screen text-gray-900">
        <Header />
        <img
          src={imgBgHomeMobile}
          alt="bg-home-mobile"
          className=" inset-0 w-full h-screen object-cover -z-10"
        />
        <SearchSection />
        <div className="h-40 bg-red-500">teste</div>
      </div>
    </>
  );
};
