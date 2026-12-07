import { NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";

type ContactFormData = {
  fullName: string;
  phone: string;
  email: string;
  company?: string;
  product: string;
  density: string;
  country: string;
  state: string;
  city: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as ContactFormData;

    const requiredFields = [
      data.fullName,
      data.phone,
      data.email,
      data.product,
      data.density,
      data.country,
      data.state,
      data.city,
      data.message,
    ];

    if (
      requiredFields.some(
        (value) => typeof value !== "string" || !value.trim()
      )
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (
      data.fullName.length > 100 ||
      data.email.length > 254 ||
      data.phone.length > 30 ||
      data.message.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "Some form fields are too long." },
        { status: 400 }
      );
    }

    const email = data.email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }



    const internationalPhone = data.phone.trim();

    if (!/^\+[1-9]\d{6,14}$/.test(internationalPhone)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid international phone number.",
        },
        { status: 400 }
      );
    }

    const fields = [
      ["Full Name", data.fullName],
      ["Phone Number (International)", internationalPhone],
      ["Email Address", email],
      ["Company Name", data.company || "Not provided"],
      ["Product Interested In", data.product],
      ["Shade Net Density", data.density],
      ["Country", data.country],
      ["State / Region", data.state],
      ["City", data.city],
      ["Message", data.message],
    ];

    const htmlRows = fields
      .map(
        ([label, value]) => `
          <tr>
            <td style="padding:12px;border:1px solid #e5e7eb;font-weight:600;color:#344437;width:35%;">
              ${escapeHtml(label)}
            </td>
            <td style="padding:12px;border:1px solid #e5e7eb;color:#263A2A;">
            ${label === "Phone Number (International)"
            ? `<a href="tel:${escapeHtml(value)}"
                 style="color:#205D2D;text-decoration:none;font-weight:600;">
                 ${escapeHtml(value)}
               </a>`
            : escapeHtml(value).replace(/\n/g, "<br>")
          }
</td>
          </tr>
        `
      )
      .join("");

    await transporter.sendMail({
      from: `"Maruti Agro Net Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email,
      subject: `New Website Enquiry - ${data.product}`,
      text: fields.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `
  <!DOCTYPE html>
  <html>
    <body style="margin:0;padding:0;background-color:#f3f6f2;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
        style="background-color:#f3f6f2;padding:30px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
              style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;">

              <!-- Header -->
              <tr>
                <td style="background-color:#205D2D;padding:30px 32px;">
                  <h1 style="margin:0;color:#ffffff;font-size:23px;letter-spacing:1px;">
                    MARUTI AGRO NET
                  </h1>
                  <p style="margin:5px 0 0;color:#dcebdc;font-size:12px;letter-spacing:2px;">
                    INDUSTRIES
                  </p>
                  <div style="height:1px;background:#ffffff40;margin:22px 0;"></div>
                  <h2 style="margin:0;color:#ffffff;font-size:21px;">
                    New Website Enquiry
                  </h2>
                  <p style="margin:9px 0 0;color:#e5f2e5;font-size:14px;line-height:22px;">
                    A new customer has submitted an enquiry through your website.
                  </p>
                </td>
              </tr>

              <!-- Email Content -->
              <tr>
                <td style="padding:28px 32px;">

                  <h3 style="margin:0 0 16px;color:#205D2D;font-size:17px;">
                    Customer Information
                  </h3>

                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                    style="border-collapse:collapse;font-size:14px;">
                    ${htmlRows}
                  </table>

                  <p style="margin:28px 0 12px;color:#205D2D;font-size:17px;font-weight:bold;">
                    Enquiry Received
                  </p>

                  <p style="margin:0;color:#647064;font-size:13px;line-height:21px;">
                    Please review the customer's requirements and contact them using the email address or phone number provided above.
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center"
                  style="background-color:#205D2D;padding:22px 20px;">
                  <p style="margin:0;color:#ffffff;font-size:14px;font-weight:bold;">
                    MARUTI AGRO NET INDUSTRIES
                  </p>
                  <p style="margin:8px 0 0;color:#e5f2e5;font-size:12px;">
                    Quality Shade Nets. Reliable Protection.
                  </p>
                  <p style="margin:12px 0 0;font-size:12px;">
                    <a href="https://www.marutiagronet.com"
                      style="color:#ffffff;text-decoration:underline;">
                      www.marutiagronet.com
                    </a>
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`,
    });

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Contact form email error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}