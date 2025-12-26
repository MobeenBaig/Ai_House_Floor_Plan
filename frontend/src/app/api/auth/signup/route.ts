import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { uploadImageFromUrl } from '@/lib/uploadToCloudinary';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, password } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Trim and validate input
    const trimmedFirstName = firstName.trim()
    const trimmedLastName = lastName.trim()
    const trimmedEmail = email.trim().toLowerCase()
    const trimmedPassword = password.trim()

    if (!trimmedFirstName || !trimmedLastName || !trimmedEmail || !trimmedPassword) {
      return NextResponse.json(
        { error: 'Fields cannot be empty or contain only spaces' },
        { status: 400 }
      )
    }

    // Validate name lengths
    if (trimmedFirstName.length < 2 || trimmedLastName.length < 2) {
      return NextResponse.json(
        { error: 'First and last names must be at least 2 characters long' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate password strength
    if (trimmedPassword.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      )
    }

    // Check that password has sufficient non-whitespace characters
    const nonWhitespaceChars = trimmedPassword.replace(/\s/g, '').length;
    if (nonWhitespaceChars < 6) {
      return NextResponse.json(
        { error: 'Password must contain at least 6 non-whitespace characters' },
        { status: 400 }
      )
    }

    // Check for password containing only whitespace
    if (/^\s+$/.test(password)) {
      return NextResponse.json(
        { error: 'Password cannot contain only spaces or whitespace characters' },
        { status: 400 }
      )
    }

    // Check for common weak passwords
    const weakPasswords = ['password', '12345678', 'qwerty', 'abc123', 'password123']
    if (weakPasswords.includes(trimmedPassword.toLowerCase())) {
      return NextResponse.json(
        { error: 'Password is too weak. Please choose a stronger password' },
        { status: 400 }
      )
    }

    // Check if user already exists (using normalized email)
    const existingUser = await prisma.user.findUnique({
      where: { email: trimmedEmail }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Default profile image URL
    const defaultImageUrl = 'https://png.pngtree.com/png-vector/20250818/ourmid/pngtree-whatsapp-default-profile-photo-vector-png-image_17034397.webp'
    
    // Upload default image to Cloudinary
    let cloudinaryImageUrl = defaultImageUrl;
    try {
      cloudinaryImageUrl = await uploadImageFromUrl(defaultImageUrl, 'profile-images');
    } catch (error) {
      console.error('Error uploading default image to Cloudinary:', error);
      // Use external URL as fallback
    }

    // Create user with NextAuth compatible fields
    const user = await prisma.user.create({
      data: {
        firstName: trimmedFirstName,
        lastName: trimmedLastName,
        name: `${trimmedFirstName} ${trimmedLastName}`, // NextAuth uses 'name' field
        email: trimmedEmail,
        password: hashedPassword,
        image: cloudinaryImageUrl // Set Cloudinary image URL
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        name: true,
        email: true,
        createdAt: true
      }
    })

    return NextResponse.json(
      { 
        message: 'User created successfully. You can now sign in.',
        user 
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}