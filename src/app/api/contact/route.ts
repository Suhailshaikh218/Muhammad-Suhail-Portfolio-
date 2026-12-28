import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Log to console for now (you'll see messages in Vercel logs)
    console.log('═══════════════════════════════════════')
    console.log('NEW CONTACT FORM SUBMISSION')
    console.log('═══════════════════════════════════════')
    console.log('Date:', new Date().toLocaleString())
    console.log('From:', name)
    console.log('Email:', email)
    console.log('Subject:', subject)
    console.log('Message:', message)
    console.log('═══════════════════════════════════════')

    // TODO: Setup email service (Resend recommended)
    // After deployment:
    // 1. Sign up at https://resend.com (free tier: 100 emails/day)
    // 2. Get API key
    // 3. Add to Vercel environment variables: RESEND_API_KEY=re_xxxxx
    // 4. Install: npm install resend
    // 5. Uncomment code below:

    /*
    import { Resend } from 'resend'
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Use your verified domain
      to: 'mmuhammadsuhail234@gmail.com',
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })
    */

    // For now, messages will appear in Vercel logs
    // Go to: Vercel Dashboard → Your Project → Logs → Functions
    
    return NextResponse.json(
      { 
        success: true,
        message: 'Thank you for your message! I will get back to you soon.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again or email directly.' },
      { status: 500 }
    )
  }
}
