import { createChatModel } from "./lc_model";
import { AskResult, AskResultSchema } from "./schema";

export async function askStructured(query: string): Promise<AskResult> {
  const { model, provider } = createChatModel();
  console.log(provider);
  //keep the instructions brief so that the schema stays visible to the model

  const system = "You are a consice assistant. Return only requested JSON.";
  const user =
    `Summarize for a beginner: \n` +
    `"${query}" \n` +
    `Return fields: summary(short paragraph), confidence(0..1)`;

  const structured = model.withStructuredOutput(AskResultSchema);

  const result = await structured.invoke([
    {
      role: "system",
      content: system,
    },
    {
      role: "user",
      content: user,
    },
  ]);

  return result;
}
