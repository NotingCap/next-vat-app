export async function GET(request) {
    const rate = 0.07; // 7% VAT rate
    return Response.json({ rate });
}