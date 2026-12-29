import { NextResponse } from 'next/server'
import { Resend } from 'resend'

// HTML escape function to prevent XSS
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return text.replace(/[&<>"']/g, m => map[m])
}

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

    // Check if Resend API key is configured
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact directly at mmuhammadsuhail234@gmail.com' },
        { status: 500 }
      )
    }

    // Log to console for debugging
    console.log('═══════════════════════════════════════')
    console.log('NEW CONTACT FORM SUBMISSION')
    console.log('═══════════════════════════════════════')
    console.log('Date:', new Date().toLocaleString())
    console.log('From:', name)
    console.log('Email:', email)
    console.log('Subject:', subject)
    console.log('═══════════════════════════════════════')

    // Escape user input for HTML
    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeSubject = escapeHtml(subject)
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')

    // Send email with Resend
    const resend = new Resend(apiKey)
    
    const { error: resendError } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: 'mmuhammadsuhail234@gmail.com',
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 8px;">
          <h2 style="color: #667eea; margin-bottom: 20px;">New Contact Form Submission</h2>
          
          <div style="background-color: white; padding: 20px; border-radius: 6px; margin-bottom: 10px;">
            <p style="margin: 10px 0;"><strong style="color: #374151;">From:</strong> ${safeName}</p>
            <p style="margin: 10px 0;"><strong style="color: #374151;">Email:</strong> <a href="mailto:${safeEmail}" style="color: #667eea;">${safeEmail}</a></p>
            <p style="margin: 10px 0;"><strong style="color: #374151;">Subject:</strong> ${safeSubject}</p>
          </div>
          
          <div style="background-color: white; padding: 20px; border-radius: 6px;">
            <p style="margin: 0 0 10px 0;"><strong style="color: #374151;">Message:</strong></p>
            <div style="color: #4b5563; line-height: 1.6;">${safeMessage}</div>
          </div>
          
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px; text-align: center;">
            Sent from muhammadsuhail.cv contact form
          </p>
        </div>
      `,
    })

    if (resendError) {
      console.error('Resend error:', resendError)
      return NextResponse.json(
        { error: 'Failed to send message. Please try again or email directly.' },
        { status: 500 }
      )
    }
    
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
      { error: 'Failed to send message. Please try again or email directly at mmuhammadsuhail234@gmail.com' },
      { status: 500 }
    )
  }
}
