"use client";

import ChatWorkflow from "@/components/chat/Workflow";
import { Input } from "@/components/ui/input";
import { ChatWorkflow as IChatWorkflow } from "@/types";
import { LucideHeartHandshake } from "lucide-react";
import { useState } from "react";
import { v4 as uuid } from "uuid";

const InitialStateDisplay = () => {
  return (
    <div className="flex h-[300px] w-full border rounded-3xl">
      <div className="flex flex-col text-3xl justify-center items-center w-full text-center text-sky-600 gap-4">
        <LucideHeartHandshake size={56} strokeWidth={2} />
        What can I help with?
      </div>
    </div>
  );
};

export default function Chat() {
  const [chatWorkflows, setChatWorkflows] = useState<IChatWorkflow[]>([]);
  const [queryInput, setQueryInput] = useState("");

  const hasWorkflows = Boolean(chatWorkflows.length);

  const handleSubmit = () => {
    if (!queryInput) {
      return;
    }

    const newWorkflow: IChatWorkflow = {
      id: uuid(),
      query: queryInput,
      contents: "",
      answer: "",
    };

    setChatWorkflows((previousWorkflows) => [
      ...previousWorkflows,
      { ...newWorkflow },
    ]);

    setQueryInput("");
  };

  return (
    <>
      {!hasWorkflows && <InitialStateDisplay />}

      {hasWorkflows &&
        chatWorkflows.map((chatWorkflow) => (
          <ChatWorkflow key={chatWorkflow.id} workflow={chatWorkflow} />
        ))}

      <form
        action={handleSubmit}
        className="w-full flex flex-col gap-4 items-center"
      >
        <Input
          value={queryInput}
          onChange={(event) => setQueryInput(event.currentTarget.value)}
          placeholder="Message AwesomeBank Bot"
          className="px-5 h-14 rounded-2xl border shadow-lg"
        />
        <span className="text-xs text-gray-500">
          AI chat can make mistakes. Check important information.
        </span>
      </form>
    </>
  );
}
