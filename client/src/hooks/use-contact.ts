import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InsertContactSubmission } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

/** quiet: the page shows its own result, so skip the pop-up. */
export function useSubmitContact({ quiet = false } = {}) {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const res = await fetch(api.contact.create.path, {
        method: api.contact.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.contact.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Your message didn't send. Please call or text (862) 423-8875.");
      }
      return api.contact.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      if (quiet) return;
      toast({
        title: "Message Sent",
        description: "Thanks for reaching out! We'll be in touch soon.",
      });
    },
    onError: (error) => {
      if (quiet) return;
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
