import { NextAuthOptions } from "next-auth"
import NextAuth from "next-auth/next"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { uploadImageFromUrl } from "@/lib/uploadToCloudinary"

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
        secure: false // For development
      }
    }
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      },
      async profile(profile) {
        // Check if user already exists in database
        const existingUser = await prisma.user.findUnique({
          where: { email: profile.email }
        });

        let cloudinaryImageUrl = '';
        
        // Only upload to Cloudinary if user doesn't exist or doesn't have an image
        if (!existingUser || !existingUser.image) {
          try {
            if (profile.picture) {
              cloudinaryImageUrl = await uploadImageFromUrl(profile.picture, 'profile-images');
            }
          } catch (error) {
            console.error('Error uploading Google profile image to Cloudinary:', error);
            // Fallback to default image if upload fails
            cloudinaryImageUrl = 'https://png.pngtree.com/png-vector/20250818/ourmid/pngtree-whatsapp-default-profile-photo-vector-png-image_17034397.webp';
          }
        } else {
          // User exists and has an image, use the existing one
          cloudinaryImageUrl = existingUser.image;
        }

        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: cloudinaryImageUrl, // Cloudinary URL (new or existing)
          firstName: profile.given_name,
          lastName: profile.family_name,
        }
      }
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          // Validate input credentials
          if (!credentials?.email || !credentials?.password) {
            console.log('Missing email or password')
            return null
          }

          // Trim and validate email format
          const email = credentials.email.trim().toLowerCase()
          if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            console.log('Invalid email format')
            return null
          }

          // Find user in database
          const user = await prisma.user.findUnique({
            where: { email }
          })

          if (!user) {
            console.log('User not found:', email)
            return null
          }

          // Check if user has a password (for OAuth users who might not have one)
          if (!user.password) {
            console.log('User has no password set (likely OAuth user):', email)
            return null
          }

          // Validate password
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          )

          if (!isPasswordValid) {
            console.log('Invalid password for user:', email)
            return null
          }

          console.log('Authentication successful for:', email)

          // Return user object in the format NextAuth expects
          return {
            id: user.id.toString(), // Ensure ID is a string
            email: user.email,
            name: user.firstName && user.lastName
              ? `${user.firstName} ${user.lastName}`
              : user.name || user.email,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            image: user.image || null,
          }
        } catch (error) {
          console.error('NextAuth authorize error:', error)
          // Don't expose internal errors to client
          return null
        }
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.firstName = user.firstName || ''
        token.lastName = user.lastName || ''
        token.image = user.image || null
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!
        session.user.firstName = (token.firstName as string) || ''
        session.user.lastName = (token.lastName as string) || ''
        session.user.image = (token.image as string) || null
      }
      return session
    }
  },

  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }