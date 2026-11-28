export async function POST(request: Request) {
	try{
		const formData = await request.formData();
		let formJSON: {[key: string]: string|File} = {};
		for (const [key, value] of formData.entries()) formJSON[key] = value;

		const fetchRes = await fetch(process.env.FORM_SUBMIT_LINK as string, {
			method: "POST",
			headers: { "Content-Type": "text/plain;charset=utf-8" },
			body: JSON.stringify(formJSON),
		});
		if (fetchRes.ok) return Response.json(["Your message is sent.",`The message you sent: ${formJSON["mainText"]}`]);
		else return Response.json(["There was an error in the submission.","There was an error in the submission."]);
	}
	catch { return Response.json(["There was an error in the submission.","There was an error in the submission."]); }
}