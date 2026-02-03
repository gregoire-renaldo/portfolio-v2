import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		console.log(body);
		console.log(process.env.USER_MAIL);

		const transporter = nodemailer.createTransport({
			port: 465,
			host: "smtp.gmail.com",
			auth: {
				user: `${process.env.USER_MAIL}`,
				pass: `${process.env.USER_MAIL_PASS}`,
			},
			secure: true,
		});

		const mailData = {
			from: "salut@mail.com",
			to: `${process.env.USER_MAIL}`,
			subject: `Message de la part de ${body.name} depuis Portfolio`,
			text: body.message,
			html: `<div>${body.message}</div><p>Sent from: ${body.email}</p>`,
		};

		await transporter.sendMail(mailData);

		return NextResponse.json({ message: "good" }, { status: 200 });
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ message: "Error sending email" },
			{ status: 500 }
		);
	}
}
