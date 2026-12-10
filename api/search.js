export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { image } = req.body;

        const response = await fetch(
            "https://ai.hackclub.com/proxy/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.HACKCLUB_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "google/gemini-2.5-flash",
                    messages: [{
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: "Identify the movie or TV show in this image. Return its title and a short description."
                            },
                            {
                                type: "image_url",
                                image_url: { url: image }
                            }
                        ]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        return res.status(200).json({
            result: data.choices[0].message.content
        });

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}