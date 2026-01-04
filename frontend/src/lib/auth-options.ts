import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { uploadImageFromUrl } from "@/lib/uploadToCloudinary";

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma),
	debug: true, // Enable debug mode for better error logging
	useSecureCookies: false, // For development only
	cookies: {
		csrfToken: {
			name: "next-auth.csrf-token",
			options: {
				httpOnly: true,
				sameSite: "lax",
				path: "/",
				secure: false, // For development
			},
		},
	},
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID || "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
			authorization: {
				params: {
					prompt: "consent",
					access_type: "offline",
					response_type: "code",
				},
			},
			async profile(profile) {
				// Check if user already exists in database
				const existingUser = await prisma.user.findUnique({
					where: { email: profile.email },
				});

				let image = profile.picture;

				if (!existingUser || !existingUser.image) {
					try {
						if (profile.picture) {
							image = await uploadImageFromUrl(
								profile.picture,
								"profile-images"
							);
						}
					} catch (error) {
						console.error("Failed to upload profile image:", error);
					}
				} else {
					image = existingUser.image;
				}

				return {
					id: profile.sub,
					name: profile.name,
					email: profile.email,
					image,
				};
			},
		}),
		CredentialsProvider({
			name: "credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) {
					throw new Error("Email and password are required");
				}

				const user = await prisma.user.findUnique({
					where: { email: credentials.email },
				});

				if (!user || !user.password) {
					throw new Error("Invalid credentials");
				}

				const isValidPassword = await bcrypt.compare(
					credentials.password,
					user.password
				);

				if (!isValidPassword) {
					throw new Error("Invalid credentials");
				}

				return {
					id: user.id,
					email: user.email,
					name: user.name,
					image: user.image,
				};
			},
		}),
	],
	pages: {
		signIn: "/login",
		error: "/login",
	},
	session: {
		strategy: "jwt",
		maxAge: 30 * 24 * 60 * 60, // 30 days
	},
	callbacks: {
		async jwt({ token, user, account }) {
			if (user) {
				token.id = user.id;
				token.image = user.image;
			}
			if (account?.provider === "google") {
				token.image = user?.image;
			}
			return token;
		},
		async session({ session, token }) {
			if (token) {
				session.user.id = token.id as string;
				session.user.image = (token.image as string) || null;
			}
			return session;
		},
	},

	secret: process.env.NEXTAUTH_SECRET,
};