"use client";

import { SubjectCard } from "@/components/faq/SubjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { axiosFetcher } from "@/constants/axios-fetcher";
import { SubjectFAQ } from "@/types";
import useSWR from "swr";

export default function FAQList() {
  const { data, isLoading } = useSWR("/api/faq", axiosFetcher);

  const hasData = !isLoading && (Boolean(data) || Boolean(data.length));
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-5 p-4 w-full lg:max-w-4xl">
        {isLoading && (
          <>
            <Skeleton className="h-[300px] w-full rounded-xl" />
            <Skeleton className="h-[300px] w-full rounded-xl" />
            <Skeleton className="h-[300px] w-full rounded-xl" />
          </>
        )}
        {hasData &&
          data.map((subjectFAQ: SubjectFAQ) => (
            <SubjectCard
              key={subjectFAQ.subject}
              subject={subjectFAQ.subject}
              faqs={subjectFAQ.faqs}
            />
          ))}
      </div>
    </div>
  );
}
