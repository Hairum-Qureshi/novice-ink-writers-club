import { z } from "zod";

const nameSchema = z
	.string()
	.trim()
	.min(1, "Name cannot be blank")
	.max(40, "Name cannot exceed 40 characters")
	.refine(val => !/\p{Extended_Pictographic}/u.test(val), {
		message: "Emojis are not allowed"
	})
	.regex(/^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s'-]+$/, {
		message: "Please enter text in either English or Spanish"
	});

export const signUpSchema = z
	.object({
		firstName: nameSchema,
		lastName: nameSchema,
		email: z.email("Invalid email address").toLowerCase(),
		password: z.string().min(8, "Password must be at least 8 characters long"),
		confirmPassword: z
			.string()
			.min(8, "Confirm password must be at least 8 characters long")
	})
	.refine(data => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"]
	});

export type SignUpFormData = z.infer<typeof signUpSchema>;
