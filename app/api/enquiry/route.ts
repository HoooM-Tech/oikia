import { NextResponse } from 'next/server';
import { z } from 'zod';

const enquirySchema = z
  .object({
    type: z.enum(['enquiry', 'booking', 'community']).default('enquiry'),
    name: z.string().trim().min(1, 'Name is required').max(100),
    email: z.string().trim().email('Invalid email address').max(254),
    company: z.string().trim().max(150).optional().default(''),
    service: z.string().trim().max(100).optional().default(''),
    project: z.string().trim().max(3000).optional().default('')
  })
  .superRefine((data, ctx) => {
    if (data.type !== 'community' && data.project.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Project details are required',
        path: ['project']
      });
    }
    if (data.type === 'booking' && data.company.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Company or podcast is required for discovery calls',
        path: ['company']
      });
    }
  });

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = enquirySchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Please check your form details and try again.', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { type, name, email, company, service, project } = result.data;
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.RESEND_TO_EMAIL || 'oikiaproduction@gmail.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'OIKIA <onboarding@resend.dev>';

    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Email service is not configured yet.' },
        { status: 500 }
      );
    }

    const subjectMap = {
      booking: `Discovery call request — ${name}`,
      community: `PodCreators Africa mailing list — ${name}`,
      enquiry: `OIKIA enquiry — ${name}`
    };

    const labelMap = {
      booking: 'Discovery Call Request',
      community: 'PodCreators Africa Mailing List',
      enquiry: 'New Website Enquiry'
    };

    const textLines = [
      labelMap[type],
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company / Podcast: ${company}` : null,
      service ? `Service Interest: ${service}` : null,
      project ? `\nProject Details:\n${project}` : null
    ].filter(Boolean);

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #101010; max-width: 600px; line-height: 1.6;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #3b3b3b; margin-bottom: 8px;">${escapeHtml(labelMap[type])}</p>
        <h2 style="margin: 0 0 20px; font-size: 22px;">${escapeHtml(name)}</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0; color: #3b3b3b; width: 160px;">Email</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0;"><a href="mailto:${escapeHtml(email)}" style="color: #2f5bff;">${escapeHtml(email)}</a></td>
          </tr>
          ${
            company
              ? `<tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0; color: #3b3b3b;">Company / Podcast</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0;">${escapeHtml(company)}</td>
                </tr>`
              : ''
          }
          ${
            service
              ? `<tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0; color: #3b3b3b;">Service Interest</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #d8cfc0;">${escapeHtml(service)}</td>
                </tr>`
              : ''
          }
        </table>
        ${
          project
            ? `<div>
                <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #3b3b3b; margin-bottom: 6px;">Project Details</p>
                <p style="white-space: pre-wrap; margin: 0; background: #f4f0e8; padding: 14px; border-radius: 6px;">${escapeHtml(project)}</p>
              </div>`
            : ''
        }
      </div>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subjectMap[type],
        text: textLines.join('\n'),
        html
      })
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, errorBody);
      return NextResponse.json(
        { error: 'Unable to send your message right now. Please try again or email oikiaproduction@gmail.com.' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you. Your message has been sent to the OIKIA team.'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error handling enquiry:', error);
    return NextResponse.json(
      { error: 'Internal server error processing enquiry' },
      { status: 500 }
    );
  }
}
