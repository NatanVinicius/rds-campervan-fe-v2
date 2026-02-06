import { Input } from '@/components/ui/input';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { CiSearch } from 'react-icons/ci';

export const SearchForm = () => {
  return (
    <>
      <form action="" className="">
        <div className="grid grid-cols-2 gap-2 text-small sm:grid-cols-4">
          <Field>
            <FieldLabel htmlFor="select-category">New/Used</FieldLabel>
            <Select>
              <SelectTrigger className="w-full border-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-0">
                <SelectGroup>
                  <SelectLabel>New or used</SelectLabel>
                  <SelectItem value="Used" className="hover:bg-primary">
                    Used
                  </SelectItem>
                  <SelectItem value="New" className="hover:bg-primary">
                    {' '}
                    New
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="input-field-price">Price</FieldLabel>
            <Input id="input-field-price" type="text" placeholder="Price" className="border-0" />
          </Field>
          <Field>
            <FieldLabel htmlFor="input-field-capacity">Capacity</FieldLabel>
            <Input id="input-field-capacity" type="text" placeholder="Capacity" className="border-0" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sorting">Sorting by</FieldLabel>
            <Select>
              <SelectTrigger className="w-full border-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-0">
                <SelectGroup>
                  <SelectLabel>Category</SelectLabel>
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
        </div>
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
