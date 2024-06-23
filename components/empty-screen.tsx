export function EmptyScreen() {
  return (
    <div className="mx-auto max-w-2xl px-4">
      <div className="flex flex-col gap-2 rounded-lg border bg-background p-8">
        <h1 className="text-lg font-semibold">
          Welcome to SailGPT!
        </h1>
        <p className="leading-normal text-muted-foreground">
          This is an AI chatbot app built to answer sailing and yachting related questions. Type a question in the chat box to get started.
        </p>
      </div>
    </div>
  )
}
