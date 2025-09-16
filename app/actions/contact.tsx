"use server"

export async function submitContactForm(formData: FormData) {
  const firstName = formData.get("firstName") as string
  const lastName = formData.get("lastName") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const service = formData.get("service") as string
  const message = formData.get("message") as string

  // Basic validation
  if (!firstName || !lastName || !email || !message) {
    return { success: false, error: "Please fill in all required fields" }
  }

  try {
    // Here you would integrate with your email service
    // For now, we'll just log the data (you can see this in your Vercel logs)
    console.log("Contact form submission:", {
      firstName,
      lastName,
      email,
      phone,
      service,
      message,
      timestamp: new Date().toISOString(),
    })

    // TODO: Replace this with actual email sending logic
    // Example with Resend:
    // const { data, error } = await resend.emails.send({
    //   from: 'Enter Agency <noreply@enter.agency>',
    //   to: ['your-email@enter.agency'],
    //   subject: `New Contact Form Submission from ${firstName} ${lastName}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>Name:</strong> ${firstName} ${lastName}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone}</p>
    //     <p><strong>Service:</strong> ${service}</p>
    //     <p><strong>Message:</strong> ${message}</p>
    //   `
    // })

    return { success: true, message: "Thank you for your message! We will get back to you soon." }
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return { success: false, error: "Something went wrong. Please try again." }
  }
}
