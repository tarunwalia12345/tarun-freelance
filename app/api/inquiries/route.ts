export async function POST(request: Request) {
  const {INQUIRY_API_URL: url, INQUIRY_API_TOKEN: token} = process.env;
  if (!url || !token) {
    return Response.json({message:"Online enquiries are currently unavailable."}, {status:503});
  }
  // Limit the payload before forwarding it to the private Express endpoint.
  const reader = request.body?.getReader();
  if (!reader) return Response.json({message:"Project details are required."}, {status:400});
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 16_384) {
      await reader.cancel();
      return Response.json({message:"The enquiry is too large."}, {status:413});
    }
    chunks.push(value);
  }
  try {
    const response = await fetch(new URL("/inquiries", url), {
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":`Bearer ${token}`},
      body:Buffer.concat(chunks),
      signal:AbortSignal.timeout(8_000),
      cache:"no-store",
    });
    if (response.status === 201) return Response.json({ok:true}, {status:201});
    if ([400,413,429].includes(response.status)) {
      return Response.json(await response.json(), {status:response.status});
    }
  } catch {
    // The public response does not expose private service settings.
  }
  return Response.json({message:"Unable to accept enquiries right now. Please try again."}, {status:503});
}
