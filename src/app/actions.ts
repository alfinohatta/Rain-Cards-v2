"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function handleContactSubmission(values: z.infer<typeof contactFormSchema>) {
  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: "Invalid form data." };
  }

  try {
    // For this example, we'll just simulate a success.
    console.log("Message received:", parsed.data);
    
    // Simulate sending a confirmation email.
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: "Thank you for your message! We will get back to you shortly." };

  } catch (error) {
    console.error("Error processing contact form:", error);
    return { success: false, message: "An unexpected error occurred. Please try again later." };
  }
}
