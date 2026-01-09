"use client";

import { ChatWorkflow as ChatWorkflowType } from "@/types";
import { LucideUserRound } from "lucide-react";
import { useState } from "react";
import AnswerGeneration from "./AnswerGeneration";
import Retrieval from "./Retrieval";

interface ChatWorkflowProps {
  workflow: ChatWorkflowType;
}

export function UserQuery({ query }: { query: string }) {
  return (
    <div className="flex flex-row-reverse gap-3 items-center p-3">
      <div className="w-12 h-12 rounded-full flex items-center justify-center p-2 border shadow-lg">
        <LucideUserRound strokeWidth={1} size={20} />
      </div>
      <p className="font-bold italic text-lg">{query}</p>
    </div>
  );
}

export default function ChatWorkflow({ workflow }: ChatWorkflowProps) {
  const [retrievedContents, setRetrievedContents] = useState("");

  const handleRetrievalDone = (contents: string) => {
    setRetrievedContents(contents);
  };

  return (
    <div className="flex flex-col">
      <UserQuery query={workflow.query} />
      {!!retrievedContents && (
        <AnswerGeneration query={workflow.query} contents={retrievedContents} />
      )}
      <Retrieval query={workflow.query} onRetrievalDone={handleRetrievalDone} />
    </div>
  );
}
