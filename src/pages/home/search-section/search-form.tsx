import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { CiSearch } from 'react-icons/ci';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { searchFormData, type SearchFormData } from './search-form.schema';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';

export const SearchForm = () => {
  const form = useForm({
    resolver: zodResolver(searchFormData),
    defaultValues: {
      capacity: undefined,
      newOrUsed: '',
      price: undefined,
      sortingBy: '',
    },
  });

  function onSubmit(values: SearchFormData) {
    console.log(values);
  }

  return (
    <>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className="grid grid-cols-2 gap-2 text-small sm:grid-cols-4">
          <Controller
            name="newOrUsed"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="sorting">Sorting by</FieldLabel>
                <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full border-0">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-0">
                    <SelectItem value="new" className="hover:bg-primary">
                      New
                    </SelectItem>
                    <SelectItem value="used" className="hover:bg-primary">
                      Used{' '}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            )}
          />

          <Controller
            name="price"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="input-field-price">Price</FieldLabel>
                <Input
                  {...field}
                  id="input-field-price"
                  type="number"
                  placeholder="Price"
                  className="border-0"
                  value={field.value ?? ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    field.onChange(v === '' ? undefined : Number(v));
                  }}
                />
              </Field>
            )}
          />

          <Controller
            name="capacity"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="input-field-capacity">Capacity</FieldLabel>
                <Input
                  {...field}
                  id="input-field-capacity"
                  type="number"
                  placeholder="Capacity"
                  className="border-0"
                  value={field.value ?? ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    field.onChange(v === '' ? undefined : Number(v));
                  }}
                />
              </Field>
            )}
          />

          <Controller
            name="sortingBy"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="sorting">Sorting by</FieldLabel>
                <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full border-0">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-0">
                    <SelectGroup>
                      <SelectItem value="lowest" className="hover:bg-primary">
                        Lowest price
                      </SelectItem>
                      <SelectItem value="highest" className="hover:bg-primary">
                        Highest price
                      </SelectItem>
                      <SelectItem value="latest" className="hover:bg-primary">
                        Latest
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            )}
          />
        </FieldGroup>

        <div className="w-full mt-6 flex justify-end text-white">
          <Button className="h-10 text-small cursor-pointer sm:w-140">
            <CiSearch />
            <p>Search Your Campervan</p>
          </Button>
        </div>
      </form>
    </>
  );
};
