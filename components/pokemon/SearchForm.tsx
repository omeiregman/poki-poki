"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { searchSchema, SearchFormValues } from "@/lib/schemas/search";

interface SearchFormProps {
  buttonText?: string;
}

export default function SearchForm({ buttonText }: SearchFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      pokemonName: "",
    },
  });

  const onSubmit = (data: SearchFormValues) => {
    router.push(`/pokemon/${data.pokemonName}`);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-row items-start gap-2 w-full">
      <div className="flex-1">
        <Input
          placeholder="Search Pokemon..."
          {...register("pokemonName")}
          error={errors.pokemonName?.message}
        />
      </div>
      <Button type="submit" size="md" aria-label="Search">
        <Search size={20} />
        {buttonText}
      </Button>
    </form>
  );
}
