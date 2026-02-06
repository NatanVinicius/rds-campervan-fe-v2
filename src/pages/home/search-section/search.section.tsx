import { SearchForm } from './search-form';

export const SearchSection = () => {
  return (
    <section className="absolute bottom-60 w-full px-4 sm:px-8">
      <div className="bg-white rounded-md shadow-md px-2 py-6 sm:px-6">
        <SearchForm />
      </div>
    </section>
  );
};
