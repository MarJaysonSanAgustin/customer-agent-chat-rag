"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { axiosFetcher } from "@/constants/axios-fetcher";
import { IRetrievedContents } from "@/types";
import { LucideBookText } from "lucide-react";
import { useEffect } from "react";
import useSWR from "swr";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { Skeleton } from "../ui/skeleton";
import ChatResponse from "./Response";

interface RetrievalProps {
  query: string;
  onRetrievalDone: (contents: string) => void;
}

function combineContents(retrievedContents: IRetrievedContents[]) {
  if (!retrievedContents || !retrievedContents.length) {
  }

  return retrievedContents.map((rc) => rc.payload.pageContent).join("\n\n");
}

export default function Retrieval({ query, onRetrievalDone }: RetrievalProps) {
  const { data, isLoading } = useSWR(
    `/api/embeddings?query=${encodeURIComponent(query)}`,
    axiosFetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const hasData = Boolean(data) && Boolean(data.length);

  useEffect(() => {
    if (hasData && !isLoading) {
      onRetrievalDone(combineContents(data));
    }
  }, [data, hasData, isLoading, onRetrievalDone]);

  return (
    <ChatResponse Icon={LucideBookText} className="shadow-none bg-muted">
      <Card className="w-full bg-muted shadow-none">
        <CardHeader>
          <CardTitle>
            {isLoading
              ? "Searching for relevant information..."
              : !hasData
                ? "Sorry, we don't have the answer to your query. Please ask anything about awesomebank."
                : "Related FAQs"}
          </CardTitle>
        </CardHeader>
        {isLoading && !data && (
          <CardContent className="flex flex-col gap-2 text-muted-foreground">
            <div className="flex items-center w-full">
              <div className="space-y-2 flex flex-col">
                <Skeleton className="h-4 w-[500px]" />
                <Skeleton className="h-4 w-[500px]" />
                <Skeleton className="h-4 w-[500px]" />
              </div>
            </div>
          </CardContent>
        )}
        {!isLoading && hasData && (
          <CardContent className="flex flex-col gap-2 text-muted-foreground">
            {data.map((d: IRetrievedContents) => (
              <div key={d.id}>
                <Drawer>
                  <DrawerTrigger asChild>
                    <div
                      key={d.id}
                      className="underline cursor-pointer"
                    >{`${d.payload.metadata.subject}: ${d.payload.metadata.question}`}</div>
                  </DrawerTrigger>
                  <DrawerContent>
                    <div className="mx-auto w-full max-w-lg">
                      <DrawerHeader>
                        <DrawerTitle>{d.payload.metadata.question}</DrawerTitle>
                        <DrawerDescription>
                          {d.payload.metadata.subject}
                        </DrawerDescription>
                      </DrawerHeader>
                      <div className="flex p-4 select-text">
                        {d.payload.pageContent}
                      </div>
                      <DrawerFooter>
                        <DrawerClose asChild>
                          <Button variant="outline">OK</Button>
                        </DrawerClose>
                      </DrawerFooter>
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            ))}
          </CardContent>
        )}
      </Card>
    </ChatResponse>
  );
}
