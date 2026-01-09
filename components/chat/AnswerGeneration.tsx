"use client";

import { useCompletion } from "@ai-sdk/react";

import ChatResponse from "./Response";
import { useEffect } from "react";

import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

function composeCompletionInput(content: string, query: string) {
  return `
1. **Provided Information:**  
   - Use the following content as your sole reference:
   <retrieved_information>
     ${content}
   </retrieved_information>
   
2. **User's Query:**  
   - Answer the query provided below using only details from the above content: "${query}"

3. **Response Guidelines:**  
   - **Content Exclusivity:**  
     - Base your entire answer solely on the provided content.  
     - Do not include any information, explanations, or context that is not explicitly contained in the content.
   - **Direct Query Response:**  
     - Address only the user's query without deviating into unrelated topics or details.
   - **No External Information:**  
     - Do not include any external or additional information beyond what is provided in the content.
     - Avoid meta commentary, explanations, or instructions in your final response.
`;
}

interface AnswerGenerationProps {
  query: string;
  contents: string;
}

export default function AnswerGeneration({
  query,
  contents,
}: AnswerGenerationProps) {
  const {
    completion,
    handleSubmit,
    isLoading: isLoadingCompletion,
    setInput,
    input,
  } = useCompletion();

  useEffect(() => {
    if (!query || !contents) {
      return;
    }

    if (isLoadingCompletion) {
      return;
    }

    const prompt = composeCompletionInput(contents, query);

    setInput(prompt);
  }, [query, contents, setInput, isLoadingCompletion]);

  useEffect(() => {
    handleSubmit();
  }, [input, handleSubmit]);

  return (
    <ChatResponse>
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle>
            {isLoadingCompletion ? "Getting your answer..." : "Answer"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoadingCompletion && !completion && (
            <div className="flex items-center w-full">
              <div className="space-y-2 flex flex-col">
                <Skeleton className="h-4 w-[500px]" />
                <Skeleton className="h-4 w-[400px]" />
                <Skeleton className="h-4 w-[500px]" />
                <Skeleton className="h-4 w-[400px]" />
                <Skeleton className="h-4 w-[500px]" />
                <Skeleton className="h-4 w-[400px]" />
              </div>
            </div>
          )}
          {completion && (
            <Markdown remarkPlugins={[remarkGfm]}>{completion}</Markdown>
          )}
        </CardContent>
      </Card>
    </ChatResponse>
  );
}
