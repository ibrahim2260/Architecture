import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, company, email, phone, projectType, market, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // ── GHL / EMAIL INTEGRATION PLACEHOLDER ─────────────────────────────
    // Wire GHL webhook here. Replace this block when ready:
    //
    //   const res = await fetch(process.env.GHL_WEBHOOK_URL!, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ name, company, email, phone, projectType, market, message }),
    //   })
    //
    // Alternative: use Resend to email directly to Tim & Jason:
    //
    //   import { Resend } from 'resend'
    //   const resend = new Resend(process.env.RESEND_API_KEY)
    //   await resend.emails.send({
    //     from: 'noreply@downeysalesassociates.com',
    //     to: ['Tim@downeysalesassociates.com', 'Jason@downeysalesassociates.com'],
    //     subject: `New project inquiry from ${name} — ${company || 'no firm listed'}`,
    //     html: `
    //       <h2>New Project Inquiry</h2>
    //       <p><strong>Name:</strong> ${name}</p>
    //       <p><strong>Company:</strong> ${company || '—'}</p>
    //       <p><strong>Email:</strong> ${email}</p>
    //       <p><strong>Phone:</strong> ${phone || '—'}</p>
    //       <p><strong>Project Type:</strong> ${projectType || '—'}</p>
    //       <p><strong>Market:</strong> ${market || '—'}</p>
    //       <h3>Message:</h3>
    //       <p>${message.replace(/\n/g, '<br/>')}</p>
    //     `,
    //   })
    // ────────────────────────────────────────────────────────────────────

    // Log for dev / placeholder until GHL is wired
    console.log('[Contact Form Submission]', {
      timestamp: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      projectType,
      market,
      message,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('[Contact Form Error]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
